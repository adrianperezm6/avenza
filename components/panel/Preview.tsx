import { COPY, localeOf } from "@/lib/panel/copy";
import { local } from "@/lib/panel/metrics";
import type { Company, Conversation, Lang } from "@/lib/panel/types";

export function Preview({ conversation: c, lang }: { conversation: Conversation; lang: Lang }) {
  const t = COPY[lang];
  const who = c.last_sender === "contact" ? "" : `${c.last_sender === "person" ? t.list.you : t.sender.agent}: `;
  const media = c.last_message_type === "text" ? "" : (t.media[c.last_message_type] ?? t.media.other);
  return <span className="block truncate text-sm text-[#4F5359]">{who}{[media, c.last_message_text].filter(Boolean).join(": ")}</span>;
}

/** The time for today, the date otherwise. */
export function When({ at, company, lang, now }: { at: string; company: Company; lang: Lang; now: number }) {
  const today = local(Date.parse(at), company.timezone).day === local(now, company.timezone).day;
  const text = new Date(at).toLocaleString(localeOf(lang), { timeZone: company.timezone, ...(today ? { hour: "numeric", minute: "2-digit" } : { day: "numeric", month: "short" }) });
  return <time dateTime={at} className="shrink-0 whitespace-nowrap text-[13px] text-[#4F5359]">{text}</time>;
}
