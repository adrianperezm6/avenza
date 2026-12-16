"use client";
import { useState } from "react";
import { getSteps } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { CalendlyLink, PageLink, pillDark, pillLight } from "./Buttons";

export function HowItWorks() {
  const { d } = useLang();
  const faqs = d.faqs;
  const steps = getSteps(d);
  const [o, setO] = useState<number | null>(0);
  return (
    <>
      <section className="px-5 pb-10 pt-32 md:px-8 md:pt-44">
        <div className="mx-auto max-w-[1280px]">
          <div className="reveal mx-auto max-w-4xl text-center">
            <h1 className="h-display text-5xl md:text-7xl">{d.howItWorks.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4F5359] md:text-xl">
              {d.howItWorks.text}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CalendlyLink className={pillDark} />
              <PageLink href="/resultados" className={pillLight}>{d.howItWorks.seeExample}</PageLink>
            </div>
          </div>
          <div className="mt-16 space-y-4">
            {steps.map((s, k) => (
              <div key={s.n} className="reveal grid gap-6 rounded-[32px] bg-[#F5F6F7] p-7 md:grid-cols-[auto_1fr_1.2fr] md:items-center md:gap-10 md:rounded-[40px] md:p-12">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#1F1E1C] text-2xl font-semibold text-white">{s.n}</span>
                <div>
                  <h2 className="h-section text-2xl md:text-4xl">{s.title}</h2>
                  <p className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-medium text-[#4F5359]">{s.meta}</p>
                </div>
                <p className="text-base leading-relaxed text-[#4F5359] md:text-lg">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-14 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-[.8fr_1.6fr] md:gap-16">
          <h2 className="h-section reveal text-4xl md:text-6xl">{d.faqTitle}</h2>
          <div className="reveal">
            {faqs.map((f, k) => (
              <div key={f.q} className="border-b border-[#E4E6E9] first:border-t">
                <button onClick={() => setO(o === k ? null : k)} aria-expanded={o === k} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium md:text-xl">
                  <span>{f.q}</span>
                  <span className={`relative h-5 w-5 shrink-0 transition-transform duration-300 ${o === k ? "rotate-45" : ""}`} aria-hidden>
                    <span className="absolute left-0 top-[9px] h-[2px] w-5 bg-[#1F1E1C]" />
                    <span className="absolute left-[9px] top-0 h-5 w-[2px] bg-[#1F1E1C]" />
                  </span>
                </button>
                <div className={`faq-panel ${o === k ? "open" : ""}`}><div><p className="pb-6 pr-10 leading-relaxed text-[#4F5359]">{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
