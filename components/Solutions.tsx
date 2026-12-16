"use client";
import Image from "next/image";
import { getProducts } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { CalendlyLink, pillDark } from "./Buttons";

export function Solutions() {
  const { d } = useLang();
  const products = getProducts(d);
  return (
    <section className="px-5 pb-10 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-[1280px]">
        <div className="reveal mx-auto max-w-4xl text-center">
          <h1 className="h-display text-5xl md:text-7xl">{d.solutions.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4F5359] md:text-xl">
            {d.solutions.text}
          </p>
        </div>
        <div className="mt-16 space-y-4">
          {products.map((p, k) => (
            <article key={p.id} id={p.id} data-surface={p.highlighted ? "dark" : undefined} className={`reveal grid gap-8 overflow-hidden rounded-[32px] p-7 md:grid-cols-2 md:gap-14 md:rounded-[44px] md:p-14 ${p.highlighted ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7]"}`}>
              <div className={k % 2 ? "md:order-2" : ""}>
                {p.tag && <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${p.highlighted ? "bg-white text-[#1F1E1C]" : "bg-white"}`}>{p.tag}</span>}
                <h2 className="h-section mt-5 text-3xl md:text-5xl">{p.title}</h2>
                {p.oneLiner && <p className={`mt-4 text-lg font-medium leading-snug ${p.highlighted ? "text-white" : ""}`}>{p.oneLiner}</p>}
                <p className={`mt-4 leading-relaxed ${p.highlighted ? "text-white/65" : "text-[#4F5359]"}`}>{p.valueProp}</p>
                <h3 className={`mt-8 text-xs font-semibold uppercase tracking-wider ${p.highlighted ? "text-white/50" : "text-[#4F5359]"}`}>{d.solutions.does}</h3>
                <ul className="mt-3 space-y-2.5">
                  {p.does.map((t) => (
                    <li key={t} className="flex gap-3 text-[15px]"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${p.highlighted ? "bg-white" : "bg-[#1F1E1C]"}`} />{t}</li>
                  ))}
                </ul>
                {p.forWhom && <><h3 className={`mt-8 text-xs font-semibold uppercase tracking-wider ${p.highlighted ? "text-white/50" : "text-[#4F5359]"}`}>{d.solutions.forWhom}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.forWhom.map((w) => (<span key={w} className={`rounded-full px-3 py-1.5 text-xs font-medium ${p.highlighted ? "bg-[#F5F6F7]" : "bg-white"}`}>{w}</span>))}
                </div></>}
                {p.integrations && <>
                <h3 className={`mt-6 text-xs font-semibold uppercase tracking-wider ${p.highlighted ? "text-white/50" : "text-[#4F5359]"}`}>{d.solutions.integrations}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.integrations.map((w) => (<span key={w} className={`rounded-full border px-3 py-1.5 text-xs ${p.highlighted ? "border-[#E4E6E9]" : "border-[#E4E6E9]"}`}>{w}</span>))}
                </div></>}
                <div className="mt-8">
                  <CalendlyLink className={`${p.highlighted ? "inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-[#1F1E1C] hover:bg-[#F5F6F7]" : pillDark}`}>{p.cta}</CalendlyLink>
                </div>
              </div>
              <div className={`relative min-h-[280px] overflow-hidden rounded-[28px] bg-white ${k % 2 ? "md:order-1" : ""}`}>
                <Image src={p.img} alt={p.alt} fill sizes="(min-width:768px) 560px, 100vw" quality={90} className="object-cover" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
