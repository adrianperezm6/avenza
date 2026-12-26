import Link from "next/link";
import { COPY, contactName, duration, localeOf, percent } from "@/lib/panel/copy";
import { metrics, period, RANGES } from "@/lib/panel/metrics";
import type { Company, Lang, PanelSource } from "@/lib/panel/types";
import { Bars } from "./Bars";
import { Preview, When } from "./Preview";

const AGENT = "#3A4FD1", PERSON = "#2A9D74", UNANSWERED = "#8A8F98";

export type Search = Record<string, string | string[] | undefined>;
export const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

function Tile({ label, value, note, previous, children }: { label: string; value: string; note?: string; previous?: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#E4E6E9] p-5">
      <dt className="text-sm text-[#4F5359]">{label}</dt>
      <dd>
        <p className="mt-1 text-3xl font-semibold tracking-tight">{value}</p>
        {note && <p className="mt-2 text-sm text-[#4F5359]">{note}</p>}
        {previous && <p className="mt-1 text-sm text-[#4F5359]">{previous}</p>}
        {children}
      </dd>
    </div>
  );
}

export async function Overview({ source, company, lang, base, search, now }: {
  source: PanelSource; company: Company; lang: Lang; base: string; search: Search; now: number;
}) {
  const t = COPY[lang], locale = localeOf(lang);
  const days = RANGES.find((r) => String(r) === one(search.dias)) ?? 30;
  const p = period(days, company.timezone, now);
  const [rows, waiting] = await Promise.all([
    source.stats(new Date(p.previousStart).toISOString()),
    source.list({ q: "", status: "waiting", since: new Date(p.start).toISOString(), page: 1 }),
  ]);
  const { current: m, previous: b, buckets, hours } = metrics(rows, company, days, now);
  const num = (n: number) => n.toLocaleString(locale);
  const before = (value: string) => t.previous(days, value);
  const date = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString(locale, { timeZone: "UTC", day: "numeric", month: "short" });
  const waitingHref = `${base}/conversaciones?estado=waiting&dias=${days}`;
  const every = Math.ceil(buckets.length / 6);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{t.nav.overview}</h1>
        <nav aria-label={t.list.range} className="flex rounded-lg border border-[#E4E6E9] p-1">
          {RANGES.map((r) => (
            <Link key={r} href={`${base}?dias=${r}`} scroll={false} aria-current={r === days ? "true" : undefined} className="flex min-h-9 items-center rounded-md px-3 text-sm text-[#4F5359] hover:bg-[#F5F6F7] aria-[current]:bg-[#1F1E1C] aria-[current]:text-white">{t.range(r)}</Link>
          ))}
        </nav>
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Tile label={t.tiles.total} value={num(m.total)} previous={before(num(b.total))} />
        <Tile label={t.tiles.response} value={duration(m.responseSeconds)} note={t.tiles.responseNote} previous={before(duration(b.responseSeconds))} />
        <Tile label={t.tiles.agentShare} value={percent(m.agentShare)} note={t.tiles.agentShareNote} previous={before(percent(b.agentShare))} />
        <Tile label={t.tiles.results} value={num(m.appointments + m.sales)} note={t.tiles.resultsNote(m.appointments, m.sales)} previous={before(num(b.appointments + b.sales))} />
        <Tile label={t.tiles.afterHours} value={num(m.afterHours)} note={m.total ? t.tiles.afterHoursNote(percent(m.afterHours / m.total)) : undefined} previous={before(num(b.afterHours))} />
        <Tile label={t.tiles.waiting} value={num(m.waiting)} note={t.tiles.waitingNote}>
          {m.waiting > 0 && <Link href={waitingHref} className="mt-1 inline-block text-sm font-medium text-[#3245AC] underline underline-offset-4">{t.tiles.waitingLink}</Link>}
        </Tile>
      </dl>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Bars title={days > 30 ? t.charts.volumeWeek : t.charts.volume} tableLabel={t.charts.table} columnLabel={t.charts.date} totalLabel={t.charts.total}
          series={[{ name: t.charts.agent, color: AGENT }, { name: t.charts.person, color: PERSON }, { name: t.charts.unanswered, color: UNANSWERED }]}
          columns={buckets.map((x, i) => ({
            key: x.from, label: x.from === x.to ? date(x.from) : `${date(x.from)} – ${date(x.to)}`,
            tick: i % every === 0 ? date(x.from) : undefined, values: [x.agent, x.person, x.unanswered],
          }))} />
        <Bars title={t.charts.hours} note={t.charts.hoursNote} tableLabel={t.charts.table} columnLabel={t.charts.hour} totalLabel={t.charts.total}
          series={[{ name: t.tiles.total, color: AGENT }]}
          columns={hours.map((v, h) => ({ key: String(h), label: `${h}:00 – ${h}:59`, tick: h % 4 === 0 ? `${h}:00` : undefined, values: [v] }))} />
      </div>

      <section className="mt-3 rounded-xl border border-[#E4E6E9]">
        <h2 className="px-5 pt-5 font-medium">{t.waitingTitle}</h2>
        {waiting.rows.length === 0 ? <p className="px-5 pb-5 pt-1 text-sm text-[#4F5359]">{t.waitingEmpty}</p> : (
          <ul className="mt-2 divide-y divide-[#E4E6E9] pb-2">
            {waiting.rows.slice(0, 5).map((c) => (
              <li key={c.id}>
                <Link href={`${waitingHref}&id=${c.id}`} className="flex min-h-14 items-center gap-4 px-5 py-2.5 hover:bg-[#F5F6F7]">
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{contactName(c.contact)}</span><Preview conversation={c} lang={lang} /></span>
                  <When at={c.last_message_at} company={company} lang={lang} now={now} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
