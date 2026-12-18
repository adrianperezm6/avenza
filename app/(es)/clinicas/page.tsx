import { clinicas as c } from "@/lib/clinicas-copy";
import { ClinicHero } from "@/components/ClinicHero";
import { ClinicasTracker, ClinicPurchase, ClinicDemoLink } from "@/components/ClinicasTracker";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/clinicas";

export const metadata = {
  ...c.meta,
  alternates: { canonical },
  openGraph: { ...c.meta, locale: "es_EC", url: canonical, images: [OG_IMAGE] },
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
      <div lang="es" className="mx-auto max-w-[1200px] px-5 pt-[var(--header-h)] md:px-8">
        <ClinicHero />
        <section id="configuracion" className="grid scroll-mt-24 items-start gap-9 border-t border-[#E4E6E9] py-12 md:grid-cols-[1.1fr_1fr] md:gap-14 md:py-20">
          <div>
            <h2 className="h-section text-[1.75rem] md:text-[2.5rem]">Cómo configuramos tu asistente</h2>
            <ol className="mt-8 space-y-7">
              {c.setup.map(({ title, body }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-[#1F1E1C] text-xs font-semibold text-white" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-medium">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed md:text-base text-[#4F5359]">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div data-surface="dark" className="rounded-[2rem] bg-[#1F1E1C] p-7 text-white md:p-9 lg:p-11">
            <h2 className="text-lg font-medium">Configuración para una sede</h2>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-4">
              <strong className="font-serif text-6xl font-normal">US$149</strong>
              <span className="text-white/75">Pago único</span>
            </p>
            <p className="my-6 border-t border-white/20 pt-6 leading-relaxed">
              Preparamos tu asistente en 48 horas tras recibir el pago, los datos de la clínica y el acceso acordado. Primero verificamos que tu cuenta sea compatible.
            </p>
            <ClinicPurchase />
            <p className="mt-5 text-sm leading-relaxed text-white/75">
              Precio para los primeros diez clientes. Garantía de 30 días sobre la configuración. Ajustes opcionales por US$39 al mes. Los cargos de Meta se pagan aparte.
            </p>
          </div>
        </section>
        <section className="grid gap-7 border-t border-[#E4E6E9] py-12 md:grid-cols-[1fr_2fr] md:gap-10 md:py-16">
          <h2 className="h-section text-[1.75rem] md:text-[2.5rem]">Preguntas frecuentes</h2>
          <div className="divide-y divide-[#E4E6E9] border-y border-[#E4E6E9]">
            {c.faq.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium marker:hidden md:gap-6 md:py-5 md:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{q}</span>
                  <span className="relative size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">
                    <span className="absolute left-0 top-[9px] h-[2px] w-5 bg-[#1F1E1C]" />
                    <span className="absolute left-[9px] top-0 h-5 w-[2px] bg-[#1F1E1C]" />
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-[#4F5359]">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="mb-16 rounded-[2rem] bg-[#F5F6F7] px-6 py-12 text-center md:py-16">
          <h2 className="h-section text-[1.75rem] md:text-[2.5rem]">¿Lo probamos con tu clínica?</h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#4F5359] md:text-lg">
            Trae una pregunta frecuente de tu clínica, sin datos de pacientes. En diez minutos, Adrian te muestra cómo respondería el asistente.
          </p>
          <ClinicDemoLink location="closing" className="btn-glow mt-6 inline-flex min-h-12 items-center rounded-full px-6 py-3.5 text-[15px] font-medium transition active:scale-[.98]" />
        </section>
      </div>
    </>
  );
}
