"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_EMAIL } from "@/lib/data";
import { SiteBookingLink } from "./ClinicasTracker";
import { useLang, withLang } from "@/lib/i18n";

export function Footer() {
  const pathname = usePathname();
  const { d, lang } = useLang();
  const L = d.nav.links.map((l) => ({ ...l, href: withLang(l.href, lang) }));
  const englishCopy = d.lang === "en";
  const englishBrand = englishCopy || Boolean(pathname?.startsWith("/en/"));
  const path = (pathname || "/").replace(/\/$/, "") || "/";
  const showHq = path === "/" || path === "/en" || path === "/contacto" || path === "/en/contact";
  return (
    <footer data-surface="dark" className="border-t border-white/10 bg-[#1F1E1C] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 pb-10 pt-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <Link href={withLang("/", lang)} aria-label={d.nav.homeAria} className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/logo-white.svg' alt='Avenza' width={1400} height={512} className='h-9 w-auto' />
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">{d.footer.aboutText}</p>
        </div>
        <div className="text-[15px]">
          <p className="mb-4 font-medium">Avenza</p>
          <ul className="space-y-3 text-white/60">
            <li><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={L[0].href}>{L[0].label}</Link></li>
            <li><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={L[1].href}>{L[1].label}</Link></li>
            <li><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={L[2].href}>{L[2].label}</Link></li>
            <li><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={L[3].href}>{L[3].label}</Link></li>
          <li><Link className="inline-flex min-h-11 items-center py-3 text-white/50 hover:text-white" href={withLang("/ecuador/agente-ia-whatsapp", lang)}>{englishCopy ? "AI agent in Ecuador" : "Agente de IA en Ecuador"}</Link></li>
          {path === "/" && <>
            <li><Link className="inline-flex min-h-11 items-center py-3 text-white/50 hover:text-white" href="/miami/agente-ia-whatsapp">Agente de IA en Miami (español)</Link></li>
            <li><Link className="inline-flex min-h-11 items-center py-3 text-white/50 hover:text-white" href="/en/miami/whatsapp-ai-agent">WhatsApp AI agent in Miami (English)</Link></li>
          </>}
          {path === "/en" && (
            <li><Link className="inline-flex min-h-11 items-center py-3 text-white/50 hover:text-white" href="/en/miami/whatsapp-ai-agent">WhatsApp AI agent in Miami (English)</Link></li>
          )}
          </ul>
        </div>
        <div className="text-[15px]">
          <p className="mb-4 font-medium">{d.footer.forWhomTitle}</p>
          <ul className="space-y-3 text-white/60">
            {d.footer.forWhom.map((x) => <li key={x}>{(x === "Clínicas" || x === "Clinics") ? <Link className="hover:text-white" href={withLang("/clinicas", lang)}>{x}</Link> : x}</li>)}
          </ul>
        </div>
        <div className="text-[15px]">
          <p className="mb-4 font-medium">{d.footer.talkTitle}</p>
          <ul className="space-y-3 text-white/60">
            <li>
              <SiteBookingLink location="footer" className="hover:text-white" />
            </li>
            <li><a className="inline-flex min-h-11 items-center py-3 hover:text-white [overflow-wrap:anywhere]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            {showHq && <li>{d.footer.hq}</li>}
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-white/10 px-5 py-6 text-xs text-white/60 md:px-8">
        <p className="mb-3 flex flex-wrap gap-5"><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={withLang("/privacidad", lang)}>{englishCopy ? "Privacy policy" : "Política de privacidad"}</Link><Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href={withLang("/eliminacion-datos", lang)}>{englishCopy ? "Data deletion" : "Eliminación de datos"}</Link></p>
        <p data-footer-brand>{englishBrand ? "Avenza is a brand of Digital Drive Solutions LLC. © 2026 Digital Drive Solutions LLC." : "Avenza es una marca de Digital Drive Solutions LLC. © 2026 Digital Drive Solutions LLC."}</p>
      </div>
    </footer>
  );
}
