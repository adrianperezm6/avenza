import type { ReactNode } from "react";
import Link from "next/link";
import { LandingData } from "./LandingData";

type GuideProps = {
  market: "clinics" | "ecuador" | "usa";
  heading: string;
  intro: string;
  cta: [label: string, href: string];
  children: ReactNode;
};

export function MarketGuide({ market, heading, intro, cta, children }: GuideProps) {
  const es = market === "usa";
  return <>
    <LandingData name={market} lang={es ? "es" : "en"} />
    <article className="mx-auto max-w-4xl px-5 pb-20 pt-32 md:px-8 md:pt-44">
      <p className="mb-6 text-sm text-[#4F5359]"><Link href={es ? "/" : "/en"}>Avenza</Link> / {es ? "Estados Unidos" : "Ecuador"}</p>
      <h1 className="h-display text-5xl md:text-7xl">{heading}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#4F5359]">{intro}</p>
      <a className="mt-7 inline-flex min-h-12 items-center justify-center text-center rounded-full bg-[#3A4FD1] px-6 py-3 font-medium text-white hover:bg-[#293CB6]" href={cta[1]}>{cta[0]}</a>
      <div className="mt-14 space-y-6 text-[17px] leading-relaxed text-[#4F5359] [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-[#E4E6E9] [&_h2]:pt-9 [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:leading-tight [&_h2]:text-[#1F1E1C] [&_a]:text-[#3A4FD1] [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6">{children}</div>
    </article>
  </>;
}
