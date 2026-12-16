"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, getProducts, getSteps, getVerticals } from "@/lib/data";
import { useLang, withLang } from "@/lib/i18n";
import { GUIAS_LINKS } from "@/lib/blog/guias-links";
import { CalendlyLink, PageLink, pillDark, pillLight, pillWhite } from "../Buttons";
import { LoopVideo } from "../LoopVideo";
import { Avatar, ChatLoop, PhoneFrame, WorkflowSheet } from "../Mocks";

const dl = (s: number) => ({ ["--d" as string]: `${s}s` });

/* ---------- Banda: mensajea a los agentes como a tu equipo ---------- */
export function TeamBand() {
  const { d } = useLang();
  return (
    <section className="px-5 py-8 md:px-8 md:py-16">
      <div className="reveal mx-auto grid min-w-0 max-w-[1280px] items-center overflow-hidden rounded-[32px] bg-[#F5F6F7] md:grid-cols-2 md:rounded-[44px]">
        <div className="p-5 md:p-16">
          <h2 className="h-section text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{d.teamBand.title}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#4F5359] md:mt-6 md:text-lg">
            {d.teamBand.text}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap md:mt-8">
            <CalendlyLink className={`${pillDark} max-sm:w-full`} />
          </div>
        </div>
        <div className="px-3 pb-3 md:hidden">
          <WorkflowSheet label={d.features.where.videoLabel} />
        </div>
        <div className="hidden h-[460px] overflow-hidden md:block">
          <LoopVideo name="agents" label={d.features.where.videoLabel} className="h-full object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Muchos agentes a la vez ---------- */
const teamV = ["dark", "light", "gray", "light", "gray"] as const;
export function ManyAgents() {
  const { d } = useLang();
  const team = d.many.team;
  return (
    <section id="agentes" className="scroll-mt-24 px-5 py-10 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="reveal mx-auto max-w-3xl text-left md:text-center">
          <h2 className="h-section text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{d.many.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:mt-6 md:text-lg">
            {d.many.text}
          </p>
        </div>
        {/* Always visible (no scroll-reveal), stable keys: 1 col mobile, 2 on sm, 3+2 centered on lg, 5 across on xl. */}
        <div className="mx-auto mt-8 flex max-w-[1280px] flex-wrap justify-center gap-3 md:mt-14 md:gap-4">
          {team.map((a, i) => (
            <div key={i} className="flex w-full items-start gap-4 rounded-[24px] bg-[#F5F6F7] p-4 transition hover:-translate-y-1 hover:bg-[#F5F6F7] sm:w-[calc((100%-0.75rem)/2)] sm:flex-col sm:gap-0 sm:rounded-[28px] sm:p-6 md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-4rem)/5)]">
              <Avatar l={a.l} variant={teamV[i]} size={48} />
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold tracking-tight sm:mt-6 sm:text-xl">{a.n}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#4F5359] sm:mt-2">{a.t}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium sm:mt-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1F1E1C] motion-safe:animate-pulse" />
                  {a.s}
                </p>
              </div>
            </div>
          ))}
        </div>
        {d.lang !== "en" && (
          <nav aria-label="Guías" className="mx-auto mt-10 max-w-3xl text-center text-[15px] text-[#4F5359]">
            <p className="font-medium text-[#1F1E1C]">Guías para entender tu agente</p>
            <ul className="mt-3 space-y-1.5">
              {GUIAS_LINKS.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`} className="underline underline-offset-4 hover:text-[#1F1E1C] max-lg:inline-flex max-lg:min-h-11 max-lg:items-center">{g.title}</Link></li>)}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}

/* ---------- Tarjetas de funciones ---------- */
export function Mem() {
  const { d } = useLang();
  const items = d.features.learn.mem;
  return (
    <div className="mt-8 space-y-2.5">
      {items.map(([k, v], i) => (
        <div key={i} className="reveal flex items-start gap-3 rounded-2xl bg-white px-4 py-3" style={dl(0.1 + i * 0.1)}>
          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1F1E1C]" />
          <p className="text-[14px] leading-snug"><span className="font-semibold">{k}:</span> <span className="text-[#4F5359]">{v}</span></p>
        </div>
      ))}
      <p className="pt-1 text-[13px] text-[#4F5359]">{d.features.learn.memNote}</p>
    </div>
  );
}
export function Connected() {
  const { d } = useLang();
  const letters = d.features.connected.letters;
  return (
    <div className="mt-8 rounded-2xl bg-white p-4">
      <div className="flex items-center gap-2">
        {[[letters[0],"dark"],[letters[1],"gray"],[letters[2],"light"],[letters[3],"light"]].map(([l, v], i) => (
          <span key={l} className="flex items-center gap-2">
            <Avatar l={l} variant={v as "dark"} size={34} />
            {i < 3 && <span className="text-[#4F5359]" aria-hidden="true">→</span>}
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm font-medium">{d.features.connected.ask}</p>
      <p className="mt-1 text-sm text-[#4F5359]">{d.features.connected.quote}</p>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F5F6F7] px-3 py-1.5 text-xs font-medium"><span className="h-1.5 w-1.5 rounded-full bg-[#1F1E1C]" />{d.features.connected.done}</p>
    </div>
  );
}
export function FeatureGrid() {
  const { d } = useLang();
  const f = d.features;
  return (
    <section className="px-5 py-6 md:px-8">
      <div className="mx-auto grid min-w-0 max-w-[1280px] gap-4 md:grid-cols-2">
        <article className="reveal flex min-w-0 flex-col overflow-hidden rounded-[32px] bg-[#F5F6F7] p-5 md:rounded-[40px] md:p-12">
          <h3 className="h-section text-2xl md:text-4xl">{f.where.title}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4F5359] md:mt-4 md:text-base">
            {f.where.text}
          </p>
          <div className="mt-5 md:hidden">
            <WorkflowSheet label={f.where.videoLabel} />
          </div>
          <div className="mt-8 hidden overflow-hidden rounded-[24px] bg-white shadow-sm md:block">
            <LoopVideo name="agents" label={f.where.videoLabel} />
          </div>
          <p className="mt-3 text-[13px] text-[#4F5359]">{d.common.illustrativeAnim}</p>
        </article>
        <article className="reveal flex min-w-0 flex-col overflow-hidden rounded-[32px] bg-[#F5F6F7] p-5 md:rounded-[40px] md:p-12" style={dl(0.1)}>
          <h3 className="h-section text-2xl md:text-4xl">{f.teach.title}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4F5359] md:mt-4 md:text-base">
            {f.teach.text}
          </p>
          <div className="mt-5 flex-1 rounded-[24px] bg-white p-4 shadow-sm md:mt-8 md:p-5">
            {f.teach.steps.map((s, i) => (
              <div key={i} className="reveal flex items-center gap-3 border-b border-[#E4E6E9] py-3.5 last:border-0" style={dl(0.1 + i * 0.12)}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#1F1E1C] text-xs font-semibold text-white">{i + 1}</span>
                <span className="text-[15px] font-medium">{s}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="reveal flex flex-col rounded-[32px] bg-[#F5F6F7] p-5 md:rounded-[40px] md:p-12">
          <h3 className="h-section text-2xl md:text-4xl">{f.learn.title}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4F5359] md:mt-4 md:text-base">
            {f.learn.text}
          </p>
          <Mem />
        </article>
        <article className="reveal flex flex-col rounded-[32px] bg-[#F5F6F7] p-5 md:rounded-[40px] md:p-12" style={dl(0.1)}>
          <h3 className="h-section text-2xl md:text-4xl">{f.connected.title}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#4F5359] md:mt-4 md:text-base">
            {f.connected.text}
          </p>
          <Connected />
        </article>
      </div>
    </section>
  );
}

/* ---------- Un agente para cada trabajo (tabs) ---------- */
export function RoleTabs() {
  const { d } = useLang();
  const products = getProducts(d);
  const verticals = getVerticals(d);
  const [i, setI] = useState(() => products.findIndex((product) => product.id === "omnicanal"));
  const [v, setV] = useState(1);
  const p = products[i];
  return (
    <section className="px-5 py-10 md:px-8 md:py-28">
      <div className="mx-auto min-w-0 max-w-[1280px]">
        <h2 className="h-section reveal text-left text-[1.7rem] leading-[1.14] md:text-center md:text-6xl md:leading-[1.06]">{d.tabs.title}</h2>
        <p className="reveal mt-4 max-w-2xl text-left text-[15px] leading-relaxed text-[#4F5359] md:mx-auto md:mt-5 md:text-center md:text-lg">{d.tabs.subtitle}</p>
        <div className="mt-8 grid min-w-0 items-center gap-8 md:mt-14 md:gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="reveal min-w-0">
            <div role="tablist" aria-label={d.tabs.listAria} className="flex max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-wrap lg:gap-2.5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {products.map((x, k) => (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => setI(k)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-[15px] font-medium transition max-lg:min-h-11 max-lg:px-4 ${k === i ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7] text-[#1F1E1C] hover:bg-[#F5F6F7]"}`}
                >
                  {x.short ?? x.title}
                </button>
              ))}
            </div>
            <div key={p.id} className="pop mt-6 md:mt-8" role="tabpanel">
              <p className="text-xl font-semibold leading-snug tracking-tight md:text-3xl">{p.oneLiner ?? p.title}</p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:mt-5 md:text-lg">{p.valueProp}</p>
              <ul className="mt-6 space-y-2.5">
                {p.does.slice(0, 4).map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-[#4F5359]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F1E1C]" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap md:mt-8 md:gap-3">
              <CalendlyLink className={`${pillDark} max-sm:w-full`} />
              <PageLink href="/soluciones" className={`${pillLight} min-h-11 max-sm:w-full`}>{d.tabs.seeAll}</PageLink>
            </div>
          </div>
          <div className="reveal min-w-0" style={dl(0.1)}>
            {p.id === "omnicanal" ? (
              <>
                <div className="mb-4 flex max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-wrap lg:justify-center lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={d.tabs.verticalsAria}>
                  {verticals.map((x, k) => (
                    <button key={x.id} role="tab" aria-selected={k === v} onClick={() => setV(k)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition max-lg:min-h-11 max-lg:py-2 ${k === v ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7] hover:bg-[#F5F6F7]"}`}>{x.label}</button>
                  ))}
                </div>
                <div className="overflow-hidden rounded-[28px] border border-[#E4E6E9] bg-white lg:hidden">
                  <ChatLoop key={`${verticals[v].id}-${d.lang}-sheet`} msgs={verticals[v].chat} title={verticals[v].label} channel={v} compact />
                </div>
                <div className="hidden lg:block">
                  <PhoneFrame><ChatLoop key={`${verticals[v].id}-${d.lang}`} msgs={verticals[v].chat} title={verticals[v].label} channel={v} compact /></PhoneFrame>
                </div>
                <p className="mt-4 text-center text-[13px] text-[#4F5359]">{d.common.illustrativeChat}</p>
              </>
            ) : (
              <div className="overflow-hidden rounded-[32px] bg-[#F5F6F7] p-6 md:p-10">
                <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[24px]">
                  <Image key={p.img + p.id} src={p.img} alt={p.alt} fill sizes="(min-width:768px) 420px, calc(100vw - 96px)" quality={90} className="pop object-cover" />
                </div>
                {p.forWhom && p.forWhom.length > 0 && <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {p.forWhom.map((w) => (<span key={w} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium">{w}</span>))}
                </div>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee de verticales ---------- */
export function Verticals() {
  const { d } = useLang();
  const items = d.marquee.items;
  const row = [...items, ...items];
  return (
    <div className="max-w-full overflow-x-clip border-y border-[#E4E6E9] py-6">
      <p className="sr-only">{d.marquee.aria}: {items.join(", ")}</p>
      <div className="marquee flex gap-10 text-xl font-semibold tracking-tight text-[#4F5359] md:gap-12 md:text-3xl" aria-hidden="true">
        {row.map((t, k) => (<span key={k} className="whitespace-nowrap">{t}</span>))}
      </div>
    </div>
  );
}

/* ---------- Founder / honest proof (replaces illustrative testimonials) ---------- */
export function FounderBand() {
  const { d } = useLang();
  const f = d.founderBand;
  return (
    <section className="px-5 py-12 md:px-8 md:py-28">
      <div className="reveal mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-[#F5F6F7] md:rounded-[44px]">
        <div className="h-[3px] bg-[#1F1E1C]" aria-hidden="true" />
        <div className="grid items-start gap-8 p-6 md:grid-cols-[200px_minmax(0,1fr)] md:items-center md:gap-12 md:p-12 lg:grid-cols-[240px_minmax(0,1fr)]">
          <div className="w-full max-w-[200px] shrink-0 md:max-w-none">
            <Image
              src="/img/adrian-perez-1152.webp"
              alt={f.photoAlt}
              width={1152}
              height={1728}
              quality={90}
              sizes="(min-width:768px) 240px, 200px"
              className="aspect-[2/3] w-full rounded-[24px] object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium tracking-wide text-[#1F1E1C]">{f.label}</p>
            <h2 className="h-section mt-2 text-[1.7rem] leading-[1.14] md:text-4xl md:leading-[1.08]">{f.name}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:text-[17px]">{f.story}</p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#4F5359]">{d.common.handoffNote}</p>
            <a
              href={f.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="founder"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-[#1F1E1C] underline decoration-[#A3A19D] underline-offset-4 hover:opacity-80"
            >
              {f.whatsapp}
            </a>
            <p className="mt-1 text-sm text-[#4F5359]">{f.phone}</p>
            <p className="mt-3 text-sm text-[#4F5359]">
              {f.emailLead}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#1F1E1C] underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-6">
              <CalendlyLink className={`${pillDark} max-sm:w-full`} data-cta-location="founder" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cómo funciona (resumen) + oferta ---------- */
export function StepsBand() {
  const { d } = useLang();
  const steps = getSteps(d);
  return (
    <section className="px-5 py-10 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="reveal mx-auto max-w-3xl text-left md:text-center">
          <h2 className="h-section text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{d.stepsBand.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:mt-6 md:text-lg">
            {d.stepsBand.text}
          </p>
        </div>
        <div className="mt-6 md:mt-14 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {steps.map((s, k) => (
            <div key={s.n} className="reveal flex gap-4 border-t border-[#E4E6E9] py-5 md:flex-col md:gap-0 md:rounded-[28px] md:border-0 md:bg-[#F5F6F7] md:p-7" style={dl(k * 0.08)}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1F1E1C] text-lg font-semibold text-white">{s.n}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight md:mt-6 md:text-xl">{s.title}</h3>
                <p className="mt-1 text-sm text-[#4F5359]">{s.meta}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4F5359] md:mt-4">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offer() {
  const { d } = useLang();
  const cards = d.offer.cards.map((c, k) => ({ ...c, cta: k < 2, hl: k === 1 }));
  return (
    <section className="px-5 pb-10 md:px-8 md:pb-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="reveal mx-auto max-w-3xl text-left md:text-center">
          <h2 className="h-section text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{d.offer.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:mt-6 md:text-lg">
            {d.offer.text}
          </p>
        </div>
        <div className="mt-8 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
          {cards.map((c, k) => (
            <div key={k} data-surface={c.hl ? "dark" : undefined} className={`reveal flex flex-col rounded-[28px] p-6 md:rounded-[32px] md:p-10 ${c.hl ? "bg-[#1F1E1C] text-white shadow-[0_0_40px_rgba(31,30,28,0.28)]" : "bg-[#F5F6F7] border border-[#E4E6E9]"}`} style={dl(k * 0.08)}>
              <p className={`text-sm font-medium ${c.hl ? "text-white" : "text-[#4F5359]"}`}>{c.t}</p>
              {c.h ? <h3 className="mt-2 text-2xl font-semibold tracking-tight md:mt-3 md:text-3xl">{c.h}</h3> : null}
              <p className={`mt-3 flex-1 text-[15px] leading-relaxed md:mt-4 md:text-base ${c.hl ? "text-white" : "text-[#4F5359]"}`}>{c.p}</p>
              {c.cta ? (
                <CalendlyLink className={`mt-6 max-sm:w-full md:mt-8 ${c.hl ? pillWhite : pillDark}`} />
              ) : (
                <Link href="/contacto" className={`mt-6 max-sm:w-full md:mt-8 ${pillDark}`}>{d.offer.talk}</Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const { d } = useLang();
  const faqs = d.faqs;
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="px-5 py-10 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1280px] gap-6 md:grid-cols-[.8fr_1.6fr] md:gap-16">
        <h2 className="h-section reveal text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{d.faqTitle}</h2>
        <div className="reveal" style={dl(0.1)}>
          {faqs.map((f, k) => (
            <div key={f.q} className="border-b border-[#E4E6E9] first:border-t">
              <button
                onClick={() => setO(o === k ? null : k)}
                aria-expanded={o === k}
                className="flex min-h-11 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium md:gap-6 md:py-6 md:text-xl"
              >
                <span>{f.q}</span>
                <span className={`relative h-5 w-5 shrink-0 transition-transform duration-300 ${o === k ? "rotate-45" : ""}`} aria-hidden>
                  <span className="absolute left-0 top-[9px] h-[2px] w-5 bg-[#1F1E1C]" />
                  <span className="absolute left-[9px] top-0 h-5 w-[2px] bg-[#1F1E1C]" />
                </span>
              </button>
              <div className={`faq-panel ${o === k ? "open" : ""}`}>
                <div><p className="pb-6 pr-10 leading-relaxed text-[#4F5359]">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA final ---------- */
export function FinalCta({ title, sub, variant }: { title?: string; sub?: string; variant?: "home" }) {
  const { d, lang } = useLang();
  const home = variant === "home";
  const heading = title ?? d.finalCta.homeTitle;
  const subline = sub ?? (home || lang === "en" ? d.finalCta.homeSub : d.finalCta.sub);
  return (
    <section className="px-5 pb-14 pt-8 md:px-8 md:pb-24">
      <div className={`reveal mx-auto max-w-[1280px] overflow-hidden rounded-[32px] bg-[#F5F6F7] px-6 pt-16 text-center md:rounded-[44px] md:pt-24 ${home ? "max-md:px-5 max-md:pt-10 max-md:text-left" : ""}`}>
        <h2 className={`h-section mx-auto max-w-3xl text-4xl md:text-6xl ${home ? "max-md:mx-0 max-md:text-[1.7rem] max-md:leading-[1.14]" : ""}`}>{heading}</h2>
        <p className={`mx-auto mt-5 max-w-xl text-lg text-[#4F5359] ${home ? "max-md:mx-0 max-md:mt-4 max-md:text-[15px]" : ""}`}>{subline}</p>
        <div className={`mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row ${home ? "max-md:items-stretch" : ""}`}>
          <a
            href={d.pricing.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-location="final-cta"
            className={`${pillDark} ${home ? "max-md:w-full" : ""}`}
          >
            {d.pricing.cta}
          </a>
        </div>
        <div className={`mx-auto mt-12 max-w-[520px] overflow-hidden md:h-[300px] ${home ? "max-md:mt-8 max-md:h-auto max-md:max-w-none max-md:rounded-[20px]" : "h-[220px]"}`}>
          <LoopVideo name="chat" label={d.hero.videoLabel} className={`h-full w-full object-cover ${home ? "max-md:h-auto max-md:object-contain" : ""}`} />
        </div>
      </div>
    </section>
  );
}
