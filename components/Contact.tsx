"use client";
import { CalendlyLink, pillDark } from "@/components/Buttons";
import { OfficeScroll } from "@/components/OfficeScroll";
import { CONTACT_EMAIL } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import Image from "next/image";

export function Contact() {
  const { d } = useLang();
  const c = d.contact;
  return (
    <section className="pb-16 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h1 className="h-display text-5xl md:text-7xl">{c.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#4F5359] md:text-xl">{c.text}</p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#4F5359]">{d.footer.hq}</p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <CalendlyLink className={pillDark} />
            <a
              href={d.founderBand.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="contacto"
              className="text-[15px] font-medium text-[#3A4FD1] underline decoration-[#3A4FD1] underline-offset-4 hover:opacity-80"
            >
              {d.founderBand.whatsapp}
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 md:mt-24">
        <OfficeScroll />
      </div>
      <div className="mx-auto mt-16 max-w-[1280px] px-5 md:mt-24 md:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="reveal rounded-[32px] bg-[#F5F6F7] p-8">
            <p className="text-sm text-[#4F5359]">{c.writeUs}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 block text-lg font-semibold tracking-tight hover:underline sm:text-xl md:text-base lg:text-lg xl:text-xl">{CONTACT_EMAIL.split("@")[0]}@<wbr />{CONTACT_EMAIL.split("@")[1]}</a>
          </div>
          <CalendlyLink data-surface="dark" className="reveal btn-glow block rounded-[32px] p-8 text-white transition hover:brightness-110" style={{ transitionDelay: ".08s" }}>
            <p className="text-sm text-white">{c.firstStep}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{c.firstStepTitle}</p>
            <p className="mt-1 text-white">{d.common.cta} →</p>
          </CalendlyLink>
        </div>
        <div className="reveal mt-4 rounded-[32px] bg-[#F5F6F7] p-8 md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <div className="w-full max-w-[200px] shrink-0">
              <Image
                src="/img/adrian-perez-1152.webp"
                alt={c.founderAlt}
                width={1152}
                height={1728}
                quality={90}
                sizes="(min-width:768px) 220px, 200px"
                className="aspect-[2/3] w-full rounded-[24px] object-cover md:w-[220px]"
              />
            </div>
            <div>
              <h2 className="h-section text-3xl md:text-4xl">{c.founderTitle}</h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#4F5359] md:text-[17px]">{c.founderText}</p>
              <p className="mt-6 font-semibold">Adrian Perez</p>
              <p className="text-sm text-[#4F5359]">{c.founderRole}</p>
              <a
                href={d.founderBand.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="contacto-founder"
                className="mt-4 inline-flex text-[15px] font-medium text-[#3A4FD1] underline decoration-[#3A4FD1] underline-offset-4 hover:opacity-80"
              >
                {d.founderBand.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
