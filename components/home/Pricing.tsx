"use client";
import { useLang } from "@/lib/i18n";

/**
 * Homepage pricing. Section id is "precios" in Spanish and "pricing" in English.
 * data-cta-location stays "pricing" in both languages so Vercel cta_whatsapp records location "pricing".
 */
export function Pricing() {
  const { lang, d } = useLang();
  const p = d.pricing;
  const id = lang === "en" ? "pricing" : "precios";
  return (
    <section
      id={id}
      data-cta-location="pricing"
      className="scroll-mt-24 bg-[#F5F6F7] px-5 py-10 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="reveal mx-auto max-w-3xl text-left md:text-center">
          <p className="text-sm font-medium tracking-wide text-[#1F1E1C]">{p.eyebrow}</p>
          <h2 className="h-section mt-3 text-[1.7rem] leading-[1.14] md:text-6xl md:leading-[1.06]">{p.title}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F5359] md:mt-6 md:text-lg">{p.subtitle}</p>
          <p className="mt-4 text-[15px] font-medium leading-relaxed text-[#1F1E1C] md:mt-5 md:text-lg">{p.launch}</p>
        </div>

        <div className="mt-8 grid min-w-0 gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
          {p.cards.map((c, k) => (
            <article
              key={c.title}
              className={`reveal flex min-w-0 flex-col rounded-[28px] border p-6 md:rounded-[32px] md:p-8 ${
                k === 0
                  ? "border-[#1F1E1C]/40 bg-[#F5F6F7] shadow-[0_0_40px_rgba(31,30,28,0.14)]"
                  : "border-[#E4E6E9] bg-white shadow-sm"
              }`}
              style={{ ["--d" as string]: `${k * 0.08}s` }}
            >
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

        <div className="reveal mx-auto mt-8 max-w-3xl rounded-[28px] border border-[#3F7A4F]/20 bg-white px-6 py-6 md:mt-12 md:px-10 md:py-8">
          <p className="text-[15px] leading-relaxed text-[#3F7A4F] md:text-base">{p.guarantee}</p>
        </div>

        <div className="reveal mt-8 flex flex-col items-start md:mt-10 md:items-center">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 max-sm:w-full items-center justify-center rounded-full bg-[#3F7A4F] px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_0_24px_rgba(63,122,79,0.4)] transition hover:bg-[#346643] active:scale-[.98]"
          >
            {p.cta}
          </a>
          <p className="mt-3 text-sm text-[#4F5359]">{p.phone}</p>
        </div>
      </div>
    </section>
  );
}
