"use client";
import Image from "next/image";
import { getVerticals } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { CalendlyLink, PageLink, pillDark, pillLight } from "./Buttons";
import { ChannelPills, ChatLoop } from "./Mocks";

export function Hero() {
  const { d } = useLang();
  const sample = getVerticals(d).find((v) => v.id === "autos") ?? getVerticals(d)[0];
  return (
    <section className="px-5 pb-8 pt-[calc(var(--header-h)+0.35rem)] max-[799px]:pb-28 lg:px-8 lg:pb-16 lg:pt-[calc(var(--header-h)+1.25rem)]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-5 min-[800px]:grid-cols-[minmax(0,1.05fr)_minmax(260px,420px)] min-[800px]:gap-10">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#4F5359]">{d.hero.badge}</p>
          <h1 className="h-display h-hero mt-1.5 text-[1.5rem] min-[390px]:text-[1.75rem] md:text-5xl lg:mt-2 lg:text-[3.15rem]">
            {d.tabs.title}
          </h1>
          <div className="mt-3">
            <ChannelPills size="sm" align="start" />
          </div>
          <p className="mt-2 text-sm font-medium text-[#1F1E1C]">{d.hero.oneHistory}</p>
          <p className="mt-2 max-w-xl text-[14px] leading-snug text-[#4F5359] md:text-base md:leading-relaxed">
            {d.hero.sub}
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <CalendlyLink className={`${pillDark} w-full sm:w-auto`}>{d.hero.cta}</CalendlyLink>
            <PageLink href="/como-funciona" className={`${pillLight} min-h-11 w-full sm:w-auto`}>{d.hero.seeHow}</PageLink>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Image
              src="/img/adrian-perez-1152.webp"
              alt={d.founderBand.photoAlt}
              width={56}
              height={56}
              quality={90}
              className="h-14 w-14 rounded-full object-cover object-[center_20%]"
            />
            <div>
              <p className="text-sm font-medium text-[#1F1E1C]">{d.founderBand.name}</p>
              <p className="text-xs font-medium text-[#1F1E1C]">{d.founderBand.label}</p>
            </div>
          </div>
        </div>
        <figure data-hero-demo className="min-w-0 max-[799px]:mb-8 min-[800px]:max-lg:mr-16">
          <div className="overflow-hidden rounded-[28px] border border-[#E4E6E9] bg-white">
            <ChatLoop key={`${sample.id}-${d.lang}`} msgs={sample.chat} title={sample.label} compact />
          </div>
          <figcaption className="mt-2 text-xs text-[#4F5359]">{d.common.illustrativeChat}</figcaption>
        </figure>
      </div>
    </section>
  );
}
