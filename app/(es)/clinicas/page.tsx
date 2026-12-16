import Image from "next/image";
import { clinicas as c, CONTACT_EMAIL } from "@/lib/clinicas-copy";
import { CalendlyCta, ClinicasTracker, WhatsAppCta } from "@/components/ClinicasTracker";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/clinicas";

export const metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: { canonical },
  openGraph: { title: c.meta.title, description: c.meta.description, url: canonical, locale: "es_EC", type: "website", images: [OG_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: c.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function ClinicasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ClinicasTracker />
      <div className="px-5 pb-28 pt-28 md:px-8 md:pb-16 md:pt-40">
        <div className="mx-auto max-w-5xl">
          <header className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h1 className="h-display h-hero text-4xl md:text-6xl">{c.hero.h1}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4F5359]">{c.hero.sub}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <WhatsAppCta label={c.hero.ctaMain} location="hero" />
                <CalendlyCta label={c.hero.ctaBackup} location="hero" />
              </div>
            </div>
            <div className="pb-28 md:pb-0">
            <Image
              src="/img/foto-recepcion-clinica.webp"
              alt={c.imageAlt}
              width={900}
              height={1100}
              priority
              className="h-auto w-full rounded-3xl object-cover max-h-[160px] md:max-h-[520px]"
            />
            </div>
          </header>

          <section className="mt-20 border-t border-[#E4E6E9] pt-12">
            <h2 className="h-section text-3xl md:text-5xl">{c.benefitsTitle}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {c.benefits.map((b) => (
                <p key={b.title} className="rounded-2xl bg-[#F5F6F7] p-6 leading-relaxed">
                  <strong>{b.title}</strong> {b.body}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-16 border-t border-[#E4E6E9] pt-12">
            <h2 className="h-section text-3xl md:text-5xl">{c.howTitle}</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {c.how.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-[#F5F6F7] p-6 leading-relaxed">
                  <strong>
                    {i + 1}. {s.title}
                  </strong>{" "}
                  {s.body}
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16 border-t border-[#E4E6E9] pt-12">
            <h2 className="h-section text-3xl md:text-5xl">{c.faqTitle}</h2>
            <div className="mt-8 divide-y divide-[#E4E6E9] border-y border-[#E4E6E9]">
              {c.faq.map(({ q, a }) => (
                <article key={q} className="py-6">
                  <h3 className="text-lg font-medium md:text-xl">{q}</h3>
                  <p className="mt-3 leading-relaxed text-[#4F5359]">{a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-[32px] bg-[#F5F6F7] p-7 md:p-12">
            <h2 className="h-section text-3xl md:text-5xl">{c.closing.title}</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-[#4F5359]">{c.closing.sub}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppCta label={c.hero.ctaMain} location="closing" />
              <CalendlyCta label={c.hero.ctaBackup} location="closing" />
            </div>
          </section>

          <p className="mt-10 text-sm text-[#4F5359]">
            <a className="underline underline-offset-4 hover:text-[#1F1E1C]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
      </div>
    </>
  );
}
