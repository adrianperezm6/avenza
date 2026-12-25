import Link from "next/link";
import { COPY, contactName, localeOf, phone } from "@/lib/panel/copy";
import { local, period, RANGES } from "@/lib/panel/metrics";
import { PAGE_SIZE, STATUSES, type Company, type Conversation, type Lang, type Message, type PanelSource } from "@/lib/panel/types";
import { OutcomeSelect } from "./OutcomeSelect";
import { one, type Search } from "./Overview";
import { Preview, When } from "./Preview";

const field = "h-10 w-full rounded-lg border border-[#E4E6E9] bg-white px-3 text-sm";

export async function Conversations({ source, company, lang, base, search, now, demo = false }: {
  source: PanelSource; company: Company; lang: Lang; base: string; search: Search; now: number; demo?: boolean;
}) {
  const t = COPY[lang];
  const path = `${base}/conversaciones`;
  const q = one(search.q).slice(0, 80), id = one(search.id);
  const status = STATUSES.find((s) => s === one(search.estado)) ?? null;
  const days = RANGES.find((r) => String(r) === one(search.dias)) ?? null;
  const page = Math.max(1, Math.min(10_000, Math.trunc(Number(one(search.pagina))) || 1));
  const filtered = Boolean(q || status || days);
  const href = (extra: Record<string, string>) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries({ q, estado: status ?? "", dias: days ? String(days) : "", pagina: page > 1 ? String(page) : "", ...extra })) if (v) params.set(k, v);
    return params.size ? `${path}?${params}` : path;
  };
  const [{ rows, total }, open] = await Promise.all([
    source.list({ q, status, since: days && new Date(period(days, company.timezone, now).start).toISOString(), page }),
    id ? source.conversation(id) : null,
  ]);

  return (
    <>
      <h1 className={`text-2xl font-semibold tracking-tight ${id ? "max-lg:sr-only" : ""}`}>{t.nav.conversations}</h1>
      <div className="mt-5 items-start gap-4 lg:grid lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className={id ? "max-lg:hidden" : ""}>
          <form key={href({ id: "" })} action={path} className="flex flex-wrap gap-2">
            <input type="search" name="q" defaultValue={q} placeholder={t.list.search} aria-label={t.list.search} className={field} />
            <select name="estado" defaultValue={status ?? ""} aria-label={t.list.status} className={`${field} min-w-0 flex-1`}>
              <option value="">{t.list.all}</option>
              {STATUSES.map((s) => <option key={s} value={s}>{t.status[s]}</option>)}
            </select>
            <select name="dias" defaultValue={days ?? ""} aria-label={t.list.range} className={`${field} min-w-0 flex-1`}>
              <option value="">{t.list.allTime}</option>
              {RANGES.map((r) => <option key={r} value={r}>{t.range(r)}</option>)}
            </select>
            <button className="h-10 rounded-lg bg-[#3A4FD1] px-4 text-sm font-medium text-white hover:bg-[#3245AC]">{t.list.apply}</button>
          </form>
          <p className="mt-3 flex min-h-6 justify-between text-sm text-[#4F5359]">
            {t.list.count(total)}
            {filtered && <Link href={path} className="underline underline-offset-4">{t.list.clear}</Link>}
          </p>
          {rows.length === 0 ? <p className="mt-2 rounded-xl border border-[#E4E6E9] p-5 text-sm text-[#4F5359]">{filtered || page > 1 ? t.list.none : t.list.empty}</p> : (
            <ul className="mt-2 divide-y divide-[#E4E6E9] overflow-hidden rounded-xl border border-[#E4E6E9] lg:max-h-[calc(100svh-19rem)] lg:min-h-96 lg:overflow-y-auto">
              {rows.map((c) => (
                <li key={c.id}>
                  <Link href={href({ id: c.id })} scroll={false} aria-current={c.id === id ? "true" : undefined} className="block px-4 py-3 hover:bg-[#F5F6F7] focus-visible:-outline-offset-2 aria-[current]:bg-[#F4F7FF]">
                    <span className="flex items-baseline justify-between gap-3"><span className="truncate text-sm font-medium">{contactName(c.contact)}</span><When at={c.last_message_at} company={company} lang={lang} now={now} /></span>
                    <Preview conversation={c} lang={lang} />
                    <Tags conversation={c} lang={lang} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {(page > 1 || total > PAGE_SIZE) && (
            <nav aria-label={t.list.pages} className="mt-3 flex justify-between text-sm font-medium">
              {page > 1 ? <Link href={href({ pagina: page > 2 ? String(page - 1) : "" })} className="py-2 underline underline-offset-4">{t.list.previous}</Link> : <span />}
              {page * PAGE_SIZE < total && <Link href={href({ pagina: String(page + 1) })} className="py-2 underline underline-offset-4">{t.list.next}</Link>}
            </nav>
          )}
        </div>
        <div className={id ? "" : "max-lg:hidden"}>
          {id && <Link href={href({ id: "" })} className="mb-3 inline-block py-2 text-sm underline underline-offset-4 lg:hidden">{t.list.back}</Link>}
          {open ? <Thread key={open.conversation.id} {...open} company={company} lang={lang} demo={demo} /> : (
            <p className="rounded-xl border border-[#E4E6E9] px-5 py-16 text-center text-sm text-[#4F5359]">{id ? t.list.missing : t.list.pick}</p>
          )}
        </div>
      </div>
    </>
  );
}

function Tags({ conversation: c, lang }: { conversation: Conversation; lang: Lang }) {
  const t = COPY[lang];
  const result = c.outcome && c.outcome !== "none" ? t.status[c.outcome] : null;
  if (c.last_sender !== "contact" && !result && !c.had_person) return null;
  return (
    <span className="mt-1.5 flex flex-wrap gap-1.5 text-xs font-medium">
      {c.last_sender === "contact" && <span className="rounded bg-[#FDF0DC] px-1.5 py-0.5 text-[#7A4A06]">{t.status.waiting}</span>}
      {result && <span className="rounded bg-[#E3F4EC] px-1.5 py-0.5 text-[#1C6B4E]">{result}</span>}
      {c.had_person && <span className="rounded bg-[#F0F1F3] px-1.5 py-0.5 text-[#4F5359]">{t.status.person}</span>}
    </span>
  );
}

const BUBBLE = { contact: "bg-[#F0F1F3] rounded-bl-sm", agent: "ml-auto bg-[#E4EBFE] rounded-br-sm", person: "ml-auto bg-[#E3F4EC] rounded-br-sm" };

function Thread({ conversation: c, messages, company, lang, demo }: { conversation: Conversation; messages: Message[]; company: Company; lang: Lang; demo: boolean }) {
  const t = COPY[lang], locale = localeOf(lang), timeZone = company.timezone;
  const name = contactName(c.contact), number = phone(c.contact.wa_id);
  const dayOf = (m: Message) => local(Date.parse(m.sent_at), timeZone).day;
  return (
    <article className="rounded-xl border border-[#E4E6E9]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E6E9] px-5 py-4">
        <div className="min-w-0"><h2 className="break-words font-semibold">{name}</h2>{number && number !== name && <p className="text-sm text-[#4F5359]">{number}</p>}</div>
        <OutcomeSelect id={c.id} outcome={c.outcome} lang={lang} demo={demo} />
      </header>
      <ol className="space-y-3 px-5 py-5 lg:max-h-[calc(100svh-19rem)] lg:min-h-96 lg:overflow-y-auto" tabIndex={0} aria-label={name}>
        {messages.map((m, i) => (
          <li key={m.id}>
            {(i === 0 || dayOf(m) !== dayOf(messages[i - 1])) && (
              <p className="py-2 text-center text-[13px] text-[#4F5359]">{new Date(m.sent_at).toLocaleDateString(locale, { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            )}
            <div className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 md:max-w-[70%] ${BUBBLE[m.sender]}`}>
              <p className="text-[13px] text-[#4F5359]">{t.sender[m.sender]} · <time dateTime={m.sent_at}>{new Date(m.sent_at).toLocaleTimeString(locale, { timeZone, hour: "numeric", minute: "2-digit" })}</time></p>
              {m.type !== "text" && <p className="text-[15px] italic">{t.media[m.type] ?? t.media.other}</p>}
              {m.body && <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">{m.body}</p>}
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
