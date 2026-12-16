"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, getProducts, getSteps } from "@/lib/data";
import { useLang, withLang } from "@/lib/i18n";
import { GUIAS_LINKS } from "@/lib/blog/guias-links";
import { CalendlyLink, pillDark } from "../Buttons";
import { LoopVideo } from "../LoopVideo";
import { Avatar, ChannelPills, WorkflowSheet } from "../Mocks";
import { CardFx, HeroChat, onTabKeys } from "./Fx";
import { Connected, Mem } from "./Sections";
import { HeroTitle, InkHeading } from "./TypeFX";

/**
 * Homepage: white canvas, serif display, Indigo CTAs. Surfaces use cool slate or white.
 * Every string comes from lib/i18n (ES/EN). Do not invent marketing copy here.
 */

const LINE = "border-[#E4E6E9]";
const frame = `mx-auto max-w-[1200px] md:border-x ${LINE}`;
const octa = "[clip-path:polygon(30%_0,70%_0,100%_30%,100%_70%,70%_100%,30%_100%,0_70%,0_30%)]";
const octaColors = ["bg-[#1F1E1C]", "bg-[#1F1E1C]", "bg-[#1F1E1C]", "bg-[#1F1E1C]"];
const teamV = ["dark", "light", "gray", "light", "gray"] as const;
const dl = (s: number) => ({ ["--d" as string]: `${s}s` });

function Eyebrow({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${accent ? "text-[#1F1E1C]" : "text-[#4F5359]"}`}>{children}</p>;
}

function Head({ eyebrow, title, sub, center = false, accentEyebrow = false, children }: { eyebrow?: string; title: string; sub?: string; center?: boolean; accentEyebrow?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`reveal px-5 pb-8 pt-12 md:px-8 md:pb-12 md:pt-20 ${center ? "text-center" : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow accent={accentEyebrow}>{eyebrow}</Eyebrow>}
        <InkHeading text={title} className="h-section mt-3 text-[1.75rem] leading-[1.12] md:text-[2.5rem]" />
        {sub && <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:text-lg">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

/** Italicize the existing trailing human clause of handoffNote. Does not change words. */
function HandoffNote({ className = "mt-4 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:text-lg" }: { className?: string }) {
  const { d } = useLang();
  const note = d.common.handoffNote;
  const i = note.lastIndexOf(". ");
  if (i === -1) return <p className={className}>{note}</p>;
  return (
    <p className={className}>
      {note.slice(0, i + 1)}{" "}
      <em className="human-italic">{note.slice(i + 2)}</em>
    </p>
  );
}

const arrow = (
  <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#4F5359]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const calIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /></svg>
);
const waIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z" /></svg>
);

/** Near-black two-line pill (existing hero strings). */
const heroCta =
  "inline-flex min-h-14 items-center gap-3 rounded-full bg-[#3A4FD1] py-2 pl-2.5 pr-6 text-left text-white transition hover:bg-[#3245AC] active:scale-[.98]";

/** Same indigo pill as the primary CTA (one style). Used for WhatsApp-to-Adrian (954). */
const waAdrianCta = heroCta;

/* ---------- 1. Hero ---------- */
/** Secondary outline pill next to the WhatsApp CTA (same height). */
const heroOutline =
  "inline-flex min-h-14 items-center gap-3 rounded-full border border-[#1F1E1C] bg-white py-2 pl-2.5 pr-6 text-left text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";

/**
 * Above the fold everything is static: badge, H1, subtext and CTAs paint with the HTML (no fade, no delay),
 * so mobile never shows a blank hero. Entrance motion is only used below the fold (.reveal).
 */
function HeroSection() {
  const { d, lang } = useLang();
  return (
    <section data-cta-location="hero" className="relative overflow-hidden pb-12 pt-[calc(var(--header-h)+1.25rem)] md:pb-20 md:pt-[calc(var(--header-h)+2rem)]">
      <div className="relative mx-auto max-w-[1200px] px-5 text-center md:px-8">
        <p className="mx-auto inline-flex max-w-full rounded-full border border-[#E4E6E9] bg-[#F5F6F7] px-4 py-1.5 text-[12.5px] font-medium text-[#4F5359] md:text-[13px]">{d.hero.badge}</p>
        <HeroTitle text={d.tabs.title} className="h-display mx-auto mt-5 max-w-[22rem] text-[clamp(40px,6vw,76px)] leading-[1.04] md:mt-6 md:max-w-[52rem]" />
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:text-lg">{d.hero.sub}</p>
        <div className="mt-6 flex flex-col items-center gap-3 md:mt-7">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={d.hero.waHref} target="_blank" rel="noopener noreferrer" className={heroCta}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#1F1E1C]">{waIcon}</span>
              <span className="text-[15px] font-medium text-white">{d.hero.waCta}</span>
            </a>
            <CalendlyLink className={heroOutline}>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F5F6F7] text-[#1F1E1C]">{calIcon}</span>
              <span className="text-[15px] font-medium">{d.hero.callCta}</span>
            </CalendlyLink>
          </div>
          <Link href={withLang("/como-funciona", lang)} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[#1F1E1C] underline-offset-4 hover:underline">
            {d.hero.seeHow} {arrow}
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-8">
          <ChannelPills size="sm" />
          <span className="text-sm font-medium text-[#1F1E1C]">{d.hero.oneHistory}</span>
        </div>
        <figure data-hero-demo className="telli-box mx-auto mt-8 max-w-[920px] rounded-[28px] p-3 md:mt-10 md:p-6">
          <HeroChat />
          <figcaption className="mt-3 text-[13px] text-[#4F5359]">{d.common.illustrativeChat}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 2. Industries strip (replaces the logo wall; no customer logos exist) ---------- */
function IndustryStrip() {
  const { d } = useLang();
  const items = d.marquee.items;
  return (
    <section className={`border-y ${LINE}`}>
      <div className={frame}>
        <p className="px-5 py-6 text-center text-sm text-[#4F5359]">{d.marquee.aria}</p>
        <ul className={`reveal grid grid-cols-2 gap-px border-t ${LINE} bg-[#E4E6E9] md:grid-cols-4`}>
          {items.map((t) => (
            <li key={t} className="flex min-h-[72px] items-center justify-center bg-[#F5F6F7] px-4 text-center text-[15px] font-semibold tracking-tight text-[#4F5359] md:min-h-[88px] md:text-lg">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Two large media cards ---------- */
function MediaCards() {
  const { d, lang } = useLang();
  const omni = getProducts(d).find((p) => p.id === "omnicanal")!;
  return (
    <section data-cta-location="demo" className={`border-b ${LINE}`}>
      <div className={frame}>
        <Head eyebrow={d.hero.channelsLabel} title={d.teamBand.title} sub={d.teamBand.text}>
          <div className="shrink-0"><ChannelPills align="start" /></div>
        </Head>
        <div className={`reveal grid gap-px border-t ${LINE} bg-[#E4E6E9] md:grid-cols-[1.15fr_1fr]`}>
          <article className="flex min-w-0 flex-col bg-[#F5F6F7]">
            <div data-fx className="telli-box m-3 flex-1 overflow-hidden rounded-[20px] p-3 md:m-5 md:p-5">
              <div className="overflow-hidden rounded-[14px] border border-[#E4E6E9] bg-[#F5F6F7]">
                <WorkflowSheet label={d.features.where.videoLabel} />
              </div>
              <p className="mt-3 text-[13px] text-[#4F5359]">{d.common.illustrativeAnim}</p>
            </div>
            <div className="px-5 pb-8 pt-3 md:px-8">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{d.features.where.title}</h3>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#4F5359]">{d.features.where.text}</p>
            </div>
          </article>
          <article className="relative flex min-w-0 flex-col justify-center bg-[#F5F6F7] md:min-h-[380px]">
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-semibold leading-snug tracking-tight md:text-2xl">{omni.oneLiner}</h3>
              <Link href={withLang("/soluciones", lang)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1F1E1C] px-5 text-[15px] font-medium text-[#1F1E1C] transition hover:bg-[#1F1E1C] hover:text-white">
                {d.tabs.seeAll} {arrow}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. How it works: step tabs + 2-cell panel ---------- */
function StepTabs() {
  const { d } = useLang();
  const steps = getSteps(d);
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <section data-cta-location="steps" className={`border-b ${LINE}`}>
      <div className={frame}>
        <Head center eyebrow={d.howItWorks.title} title={d.stepsBand.title} sub={d.stepsBand.text} />
        <div className={`reveal border-t ${LINE} px-5 py-4 md:px-8`}>
          <div role="tablist" aria-label={d.howItWorks.title} className="telli-tabs flex max-w-full gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden">
            {steps.map((x, k) => (
              <button key={x.n} id={`step-tab-${k}`} role="tab" aria-selected={k === i} aria-controls="step-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
                onKeyDown={(e) => onTabKeys(e, k, steps.length, setI, (j) => `step-tab-${j}`)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-[15px] font-medium transition ${k === i ? "border-[#C5C8CD] bg-[#F5F6F7] text-[#1F1E1C] shadow-[0_6px_24px_-10px_rgba(31,30,28,.55)]" : "border-transparent text-[#4F5359] hover:text-[#1F1E1C]"}`}>
                {x.title}
              </button>
            ))}
          </div>
        </div>
        <div id="step-panel" role="tabpanel" tabIndex={0} aria-labelledby={`step-tab-${i}`} className={`grid gap-px border-t ${LINE} bg-[#E4E6E9] md:grid-cols-2`}>
          <div className="flex min-w-0 flex-col bg-[#F5F6F7] p-6 md:p-10">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1F1E1C] text-lg font-semibold text-white">{s.n}</span>
            <h3 key={s.n} className="pop mt-6 text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
            <p className="mt-1 text-sm font-medium text-[#1F1E1C]">{s.meta}</p>
            <p className="mt-4 max-w-lg flex-1 text-[15px] leading-relaxed text-[#4F5359] md:text-base">{s.text}</p>
            <div className="mt-8"><CalendlyLink className={`${pillDark} max-sm:w-full`} /></div>
          </div>
          <div className="telli-box min-w-0 p-6 md:p-10" aria-hidden="true">
            <ol className="space-y-3">
              {steps.map((x, k) => (
                <li key={x.n} className={`flex items-center gap-4 rounded-2xl border px-4 py-4 transition ${k === i ? "border-[#C5C8CD] bg-[#F5F6F7] shadow-[0_10px_34px_-16px_rgba(31,30,28,.5)]" : "border-transparent bg-[#F5F6F7]/55"}`}>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold ${k === i ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7] text-[#4F5359] ring-1 ring-[#E4E6E9]"}`}>{x.n}</span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold">{x.title}</span>
                    <span className="block text-[13px] text-[#4F5359]">{x.meta}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Feature cells + agent row ---------- */
function Features() {
  const { d, lang } = useLang();
  const f = d.features;
  return (
    <section className={`border-b ${LINE}`}>
      <div className={frame}>
        <Head center title={d.many.title} sub={d.many.text} />
        <div className={`reveal grid gap-px border-t ${LINE} bg-[#E4E6E9] lg:grid-cols-3`}>
          <article className="min-w-0 bg-[#F5F6F7] p-6 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{f.teach.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4F5359]">{f.teach.text}</p>
            <div data-fx className="telli-box mt-6 rounded-[20px] p-3">
              {f.teach.steps.map((s, k) => (
                <div key={k} className="flex items-center gap-3 border-b border-[#E4E6E9] px-2 py-3 last:border-0">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1F1E1C] text-xs font-semibold text-white">{k + 1}</span>
                  <span className="text-[14.5px] font-medium">{s}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="min-w-0 bg-[#F5F6F7] p-6 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{f.learn.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4F5359]">{f.learn.text}</p>
            <div data-fx className="telli-box mt-6 rounded-[20px] p-3 [&>div]:mt-0"><Mem /></div>
          </article>
          <article className="min-w-0 bg-[#F5F6F7] p-6 md:p-8">
            <h3 className="text-xl font-semibold tracking-tight">{f.connected.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4F5359]">{f.connected.text}</p>
            <div data-fx className="telli-box mt-6 rounded-[20px] p-3 [&>div]:mt-0"><Connected /></div>
          </article>
        </div>
        <ul className={`reveal grid gap-px border-t ${LINE} bg-[#E4E6E9] sm:grid-cols-2 lg:grid-cols-5`}>
          {d.many.team.map((a, k) => (
            <li key={a.n} className="flex min-w-0 flex-col bg-[#F5F6F7] p-6">
              <Avatar l={a.l} variant={teamV[k]} size={40} />
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{a.n}</h3>
              <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-[#4F5359]">{a.t}</p>
              <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#F5F6F7] px-3 py-1.5 text-xs font-medium text-[#1F1E1C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1F1E1C] motion-safe:animate-pulse" />{a.s}
              </p>
            </li>
          ))}
        </ul>
        {lang !== "en" && (
          <nav aria-label="Guías" className={`border-t ${LINE} px-5 py-8 text-center text-[15px] text-[#4F5359]`}>
            <p className="font-medium text-[#1F1E1C]">Guías para entender tu agente</p>
            <ul className="mt-3 space-y-1.5">
              {GUIAS_LINKS.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#1F1E1C]">{g.title}</Link></li>)}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}

/* ---------- 6. Gradient product band + bottom CTA bar ---------- */
function DashPanel() {
  const { d } = useLang();
  const r = d.results;
  const note = d.resultsBand.note;
  return (
    <div data-fx className="overflow-hidden rounded-[18px] border border-[#E4E6E9] bg-white shadow-[0_24px_60px_-28px_rgba(31,30,28,.55)]">
      <div className="border-b border-[#E4E6E9] px-5 py-3">
        <p className="text-[15px] font-semibold">{r.panelTitle}</p>
        <p className="mt-1 text-[13px] leading-snug text-[#4F5359]">{note}</p>
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <div>
          <p className="text-[13px] font-medium text-[#4F5359]">{r.cardResp}</p>
          <p className="mt-1 text-[15px] font-semibold tracking-tight">—</p>
          <div className="mt-3 h-16 overflow-hidden rounded-lg bg-[#F5F6F7]" aria-hidden="true">
            <div className="h-full w-3/4 origin-left scale-y-75 blur-[8px] opacity-40">
              <div className="h-full w-full bg-gradient-to-r from-[#C5C8CD] to-[#C5C8CD]" />
            </div>
          </div>
        </div>
        <div>
          <p className="text-[13px] font-medium text-[#4F5359]">{r.cardLeads}</p>
          <p className="mt-1 text-[15px] font-semibold tracking-tight">—</p>
          <div className="mt-3 flex h-16 items-end gap-1.5 overflow-hidden rounded-lg bg-[#F5F6F7] px-3 pb-2" aria-hidden="true">
            {[40, 55, 35, 70, 48, 80, 60, 75].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-[#C5C8CD] blur-[6px] opacity-40" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultsBand() {
  const { d, lang } = useLang();
  const r = d.resultsBand;
  return (
    <section data-cta-location="results-band" className="px-5 py-12 md:px-8 md:py-20">
      <div className="reveal mx-auto max-w-[1200px] overflow-hidden rounded-[28px] border border-[#E4E6E9] bg-white shadow-[0_30px_80px_-50px_rgba(31,30,28,.5)]">
        <div className="telli-band grid items-center gap-8 p-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:p-14">
          <div className="min-w-0">
            <Eyebrow>{d.nav.links[2].label}</Eyebrow>
            <InkHeading text={r.title} className="h-section mt-3 text-[1.75rem] leading-[1.12] md:text-4xl" />
            <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:text-base">{r.text}</p>
            <Link href={withLang("/resultados", lang)} className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-[#1F1E1C] underline underline-offset-4 hover:opacity-80">{r.seePanel} {arrow}</Link>
          </div>
          <div className="min-w-0">
            <DashPanel />
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[#E4E6E9] bg-white px-6 py-5 md:flex-row md:items-center md:justify-between md:px-14">
          <div>
            <p className="text-[15px] font-semibold">{d.offer.title}</p>
            <p className="text-sm text-[#4F5359]">{d.offer.text}</p>
          </div>
          <CalendlyLink className={`${pillDark} shrink-0 max-sm:w-full`} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Use cases: tabs + wide photo card + 4 cells ---------- */
function UseCases() {
  const { d, lang } = useLang();
  const products = getProducts(d);
  const [i, setI] = useState(() => Math.max(0, products.findIndex((x) => x.id === "omnicanal")));
  const p = products[i];
  const does = p.does.slice(0, 4);
  const cols = does.length >= 4 ? "md:grid-cols-4" : does.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <section className={`border-y ${LINE}`}>
      <div className={frame}>
        <Head eyebrow={d.tabs.listAria} title={d.solutions.title} sub={d.tabs.subtitle}>
          <div role="tablist" aria-label={d.tabs.listAria} className="telli-tabs flex max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:max-w-[460px] md:flex-wrap md:justify-end md:overflow-visible md:[mask-image:none] [&::-webkit-scrollbar]:hidden">
            {products.map((x, k) => (
              <button key={x.id} id={`usecase-tab-${k}`} role="tab" aria-selected={k === i} aria-controls="usecase-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
                onKeyDown={(e) => onTabKeys(e, k, products.length, setI, (j) => `usecase-tab-${j}`)}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition ${k === i ? "border-[#C5C8CD] bg-[#F5F6F7] text-[#1F1E1C] shadow-[0_6px_24px_-10px_rgba(31,30,28,.55)]" : "border-transparent text-[#4F5359] hover:text-[#1F1E1C]"}`}>
                {x.short ?? x.title}
              </button>
            ))}
          </div>
        </Head>
        <div id="usecase-panel" role="tabpanel" tabIndex={0} aria-labelledby={`usecase-tab-${i}`} key={p.id} className="pop">
          <div className={`relative border-t ${LINE} bg-[#1F1E1C] md:min-h-[460px]`}>
            <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
              <Image src={p.img} alt={p.alt} fill sizes="(min-width:1200px) 1200px, 100vw" quality={85} loading="lazy" className="object-cover object-[center_25%]" />
            </div>
            <div className="absolute inset-0 hidden bg-gradient-to-t from-[#1F1E1C] via-[#1F1E1C]/55 to-transparent md:block" aria-hidden="true" />
            <div data-surface="dark" className="relative bg-[#1F1E1C] p-6 text-white md:flex md:min-h-[460px] md:flex-col md:justify-end md:bg-transparent md:p-10">
              <h3 className="max-w-2xl text-xl font-semibold leading-snug tracking-tight md:text-3xl">{p.oneLiner ?? p.title}</h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/85">{p.valueProp}</p>
              <Link href={withLang("/soluciones", lang)} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/70 px-5 text-[15px] font-medium text-white transition hover:bg-white hover:text-[#1F1E1C]">{d.tabs.seeAll} {arrow}</Link>
            </div>
          </div>
          <ul className={`grid grid-cols-1 gap-px border-t ${LINE} bg-[#E4E6E9] sm:grid-cols-2 ${cols}`}>
            {does.map((t, k) => (
              <li key={t} className="flex min-w-0 flex-col bg-[#F5F6F7] p-6">
                <span className={`grid h-11 w-11 place-items-center text-sm font-semibold text-white ${octa} ${octaColors[k % 4]}`} aria-hidden="true">{k + 1}</span>
                <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359]">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 9. Founder (stands in for the customer-quote grid; no real customer quotes exist) ---------- */
function Founder() {
  const { d } = useLang();
  const f = d.founderBand;
  return (
    <section data-cta-location="founder" className={`border-y ${LINE}`}>
      <div className={frame}>
        <Head eyebrow={f.label} title={f.name} accentEyebrow />
        <div className={`reveal grid gap-px border-t ${LINE} bg-[#E4E6E9] md:grid-cols-[320px_minmax(0,1fr)]`}>
          <div className="bg-[#F5F6F7] p-5 md:p-8">
            <Image src="/img/adrian-perez-1152.webp" alt={f.photoAlt} width={1152} height={1728} quality={90} sizes="(min-width:768px) 256px, 240px" loading="lazy" className="aspect-[2/3] w-full max-w-[240px] rounded-[20px] object-cover md:max-w-none" />
          </div>
          <div className="min-w-0 bg-[#F5F6F7] p-6 md:p-12">
            <p className="max-w-2xl text-[16px] leading-relaxed text-[#1F1E1C] md:text-xl md:leading-relaxed">{f.story}</p>
            <HandoffNote className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#4F5359]" />
            <a href={f.whatsappHref} target="_blank" rel="noopener noreferrer" data-cta-location="founder"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3A4FD1] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#3245AC] active:scale-[.98]">
              {f.whatsapp}
            </a>
            <p className="mt-1 text-sm text-[#4F5359]">{f.phone}</p>
            <p className="mt-3 text-sm text-[#4F5359]">
              {f.emailLead}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center py-3 font-medium text-[#1F1E1C] underline underline-offset-4">{CONTACT_EMAIL}</a>
            </p>
            <div className="mt-4"><CalendlyLink className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[#1F1E1C] underline-offset-4 hover:underline" data-cta-location="founder">{d.common.cta} {arrow}</CalendlyLink></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Pricing (id precios / pricing; cta location "pricing") ---------- */
function PricingSection() {
  const { lang, d } = useLang();
  const p = d.pricing;
  return (
    <section id={lang === "en" ? "pricing" : "precios"} data-cta-location="pricing" className={`scroll-mt-24 border-b ${LINE}`}>
      <div className={frame}>
        <Head center eyebrow={p.eyebrow} title={p.title} sub={p.subtitle} />
        <p className="reveal px-5 pb-8 text-center text-[15px] font-medium leading-relaxed text-[#1F1E1C] md:pb-12 md:text-lg">{p.launch}</p>
        <div className={`reveal grid gap-px border-t ${LINE} bg-[#E4E6E9] md:grid-cols-3`}>
          {p.cards.map((c, k) => (
            <article key={c.title} className={`flex min-w-0 flex-col p-6 md:p-8 ${k === 0 ? "bg-[#F5F6F7] shadow-[inset_0_0_0_1px_#1F1E1C]" : "bg-[#F5F6F7]"}`}>
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{c.title}</h3>
              <p className="mt-2 break-words text-lg font-medium text-[#1F1E1C] md:text-xl">{c.price}</p>
              <ul className="mt-5 flex flex-1 flex-col gap-3">
                {c.bullets.map((b) => (
                  <li key={b} className="flex min-w-0 gap-3 text-[15px] leading-relaxed text-[#4F5359]">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F1E1C]" aria-hidden />
                    <span className="min-w-0">{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={`flex flex-col items-start gap-5 border-t ${LINE} px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10`}>
          <p className="reveal max-w-2xl text-[15px] leading-relaxed text-[#4F5359] md:text-base">{p.guarantee}</p>
          <div className="flex flex-col items-start md:items-end">
            <a href={p.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#3A4FD1] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#3245AC] active:scale-[.98] max-sm:w-full">
              {p.cta}
            </a>
            <p className="mt-3 text-sm text-[#4F5359]">{p.phone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 11. FAQ ---------- */
function FaqSection({ faqs }: { faqs: { q: string; a: string }[] }) {
  const { d } = useLang();
  const [o, setO] = useState<number | null>(0);
  return (
    <section className={`border-b ${LINE}`}>
      <div className={`${frame} grid md:grid-cols-[.8fr_1.6fr]`}>
        <div className="reveal px-5 pb-2 pt-12 md:px-8 md:py-20">
          <InkHeading text={d.faqTitle} className="h-section text-[1.75rem] leading-[1.12] md:text-[2.5rem]" />
        </div>
        <div className={`reveal px-5 pb-12 md:border-l md:px-10 md:py-12 ${LINE}`} style={dl(0.1)}>
          {faqs.map((f, k) => (
            <div key={f.q} className={`border-b ${LINE} first:border-t`}>
              <button onClick={() => setO(o === k ? null : k)} aria-expanded={o === k} aria-controls={`faq-${k}`}
                className="flex min-h-11 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium md:gap-6 md:py-5 md:text-lg">
                <span>{f.q}</span>
                <span className={`relative h-5 w-5 shrink-0 transition-transform duration-300 ${o === k ? "rotate-45" : ""}`} aria-hidden>
                  <span className="absolute left-0 top-[9px] h-[2px] w-5 bg-[#1F1E1C]" />
                  <span className="absolute left-[9px] top-0 h-5 w-[2px] bg-[#1F1E1C]" />
                </span>
              </button>
              <div id={`faq-${k}`} className={`faq-panel ${o === k ? "open" : ""}`}>
                <div><p className="pb-6 pr-10 leading-relaxed text-[#4F5359]">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12. Closing dome CTA ---------- */
function Closing() {
  const { d } = useLang();
  return (
    <section data-cta-location="final-cta" className="relative overflow-hidden pt-16 md:pt-24">
      <div className="relative mx-auto max-w-[1200px] px-5 text-center md:px-8">
        <InkHeading text={d.finalCta.homeTitle} className="h-section mx-auto max-w-3xl text-[1.9rem] leading-[1.1] md:text-5xl" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:text-lg">{d.finalCta.homeSub}</p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <a href={d.pricing.href} target="_blank" rel="noopener noreferrer" data-cta-location="final-cta" className={waAdrianCta}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#3A4FD1]">{waIcon}</span>
            <span className="flex flex-col leading-tight">
              <span className="text-[15px] font-medium text-white">{d.pricing.cta}</span>
              <span className="text-[13px] text-white">{d.pricing.phone}</span>
            </span>
          </a>
          <CalendlyLink className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[#1F1E1C] underline-offset-4 hover:underline">
            {d.common.cta} {arrow}
          </CalendlyLink>
        </div>
        <div className="telli-box relative mx-auto mt-12 w-full max-w-[1200px] overflow-hidden rounded-t-[28px] border-x border-t border-white p-3 pb-0 md:p-5 md:pb-0">
          <div className="overflow-hidden rounded-t-[18px] bg-white">
            <LoopVideo name="chat" label={d.hero.videoLabel} className="w-full" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-white/0 to-white md:h-40" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function TelliHome({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <CardFx />
      <HeroSection />
      <IndustryStrip />
      <MediaCards />
      <StepTabs />
      <Features />
      <ResultsBand />
      <UseCases />
      <Founder />
      <PricingSection />
      <FaqSection faqs={faqs} />
      <Closing />
    </>
  );
}
