import type { ReactNode } from "react";
export function LegalPage({ title, updated, children, lang = "es" }: { lang?: "es" | "en"; title: string; updated: string; children: ReactNode }) {
  return (
    <section className="px-5 pb-16 pt-32 md:px-8 md:pb-28 md:pt-44">
      <div className="mx-auto max-w-3xl">
        <h1 className="h-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 text-sm text-[#4F5359]">{lang === "en" ? "Last updated" : "Última actualización"} · {updated}</p>
        <div className="mt-10 space-y-8 text-[17px] leading-relaxed text-[#4F5359] [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-[#1F1E1C] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:underline">
          {children}
        </div>
      </div>
    </section>
  );
}
