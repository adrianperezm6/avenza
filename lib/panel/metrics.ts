import type { Company, Stat } from "./types";

const DAY = 86_400_000;
export const RANGES = [7, 30, 90] as const;
export type Range = (typeof RANGES)[number];

const formats = new Map<string, Intl.DateTimeFormat>();
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Calendar day, weekday and time of an instant in a time zone. */
export function local(at: number, timeZone: string) {
  let format = formats.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-US", {
      timeZone, hourCycle: "h23", weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    formats.set(timeZone, format);
  }
  const p = Object.fromEntries(format.formatToParts(at).map((x) => [x.type, x.value]));
  return {
    day: `${p.year}-${p.month}-${p.day}`,
    weekday: WEEKDAYS.indexOf(p.weekday),
    hour: Number(p.hour),
    minutes: Number(p.hour) * 60 + Number(p.minute),
    asUtc: Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second),
  };
}

export function addDays(day: string, n: number) {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}

/** The instant a calendar day starts in a time zone. */
export function dayStart(day: string, timeZone: string) {
  const utc = Date.parse(`${day}T00:00:00Z`);
  const offset = (at: number) => local(at, timeZone).asUtc - Math.floor(at / 1000) * 1000;
  return utc - offset(utc - offset(utc));
}

/** The last `days` calendar days including today, and the same stretch of time just before. */
export function period(days: number, timeZone: string, now: number) {
  const firstDay = addDays(local(now, timeZone).day, 1 - days);
  const previousStart = dayStart(addDays(firstDay, -days), timeZone);
  return { firstDay, start: dayStart(firstDay, timeZone), previousStart, previousEnd: now - days * DAY };
}

const minutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

export function isAfterHours(at: number, company: Company) {
  const t = local(at, company.timezone);
  return !company.open_days.includes(t.weekday) || t.minutes < minutes(company.opens) || t.minutes >= minutes(company.closes);
}

function median(values: number[]) {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function summary(rows: Stat[], company: Company) {
  const answered = rows.filter((r) => r.had_agent || r.had_person);
  return {
    total: rows.length,
    responseSeconds: median(rows.flatMap((r) => (r.first_response_seconds === null ? [] : [r.first_response_seconds]))),
    /** Share of answered conversations that no person had to join. */
    agentShare: answered.length ? answered.filter((r) => !r.had_person).length / answered.length : null,
    afterHours: rows.filter((r) => isAfterHours(Date.parse(r.started_at), company)).length,
    waiting: rows.filter((r) => r.last_sender === "contact").length,
    appointments: rows.filter((r) => r.outcome === "appointment").length,
    sales: rows.filter((r) => r.outcome === "sale").length,
    leads: rows.filter((r) => r.outcome === "lead").length,
  };
}

export type Bucket = { from: string; to: string; agent: number; person: number; unanswered: number };

export function metrics(rows: Stat[], company: Company, days: number, now: number) {
  const p = period(days, company.timezone, now);
  const at = (r: Stat) => Date.parse(r.started_at);
  const current = rows.filter((r) => at(r) >= p.start && at(r) <= now);
  const previous = rows.filter((r) => at(r) >= p.previousStart && at(r) <= p.previousEnd);

  // Daily bars up to 30 days, weekly beyond that. The last week may be shorter.
  const size = days > 30 ? 7 : 1;
  const buckets: Bucket[] = [];
  for (let i = 0; i < days; i += size) {
    buckets.push({ from: addDays(p.firstDay, i), to: addDays(p.firstDay, Math.min(i + size, days) - 1), agent: 0, person: 0, unanswered: 0 });
  }
  const hours = Array.from({ length: 24 }, () => 0);
  for (const r of current) {
    const t = local(at(r), company.timezone);
    hours[t.hour]++;
    const i = Math.floor((Date.parse(`${t.day}T00:00:00Z`) - Date.parse(`${p.firstDay}T00:00:00Z`)) / DAY / size);
    buckets[i][r.had_person ? "person" : r.had_agent ? "agent" : "unanswered"]++;
  }
  return { current: summary(current, company), previous: summary(previous, company), buckets, hours };
}
