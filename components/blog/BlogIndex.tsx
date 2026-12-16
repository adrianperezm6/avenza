import Link from "next/link";
import { posts, fecha, readMins, DEFAULT_AUTHOR } from "@/lib/blog";
import { postsEn } from "@/lib/blog/en";
import { Masthead, NpFooter, dateMid, dateShort } from "@/components/blog/Masthead";
import { Md } from "@/components/blog/Md";
import { Halftone } from "@/components/blog/Halftone";
import { CoverFigure } from "@/components/blog/CoverFigure";
import { CalendlyLink } from "@/components/Buttons";

type BlogLang = "es" | "en";

/** Artículos con portada real (PNG en public/blog/og) en vez del semitono generado. Valor = pie de foto (español). */
const REAL_COVERS: Record<string, string> = {
  "google-agente-gemini-companias-minis": "Un agente conectado a un correo, un chat y un documento, con dos minis, dibujado con puntos azules",
};

/** Una tarjeta del índice, en el idioma de la página. `coverSlug` = slug español (clave de portadas); `href` = ruta del artículo. */
type Item = { key: string; coverSlug: string; href: string; section: "Noticias" | "Guías"; title: string; dek: string; date: string; dateline?: string; author: string; body: string; coverAlt?: string; coverCaption?: string; mins: number };

function itemsFor(lang: BlogLang): Item[] {
  if (lang === "en") {
    return postsEn.map((p) => ({
      key: p.slug, coverSlug: p.esSlug, href: `/en/blog/${p.slug}`, section: p.section, title: p.title, dek: p.dek, date: p.date, dateline: p.dateline,
      author: p.author, body: p.body, coverAlt: p.coverAlt, coverCaption: p.coverCaption, mins: readMins(p),
    }));
  }
  return posts.map((p) => ({
    key: p.slug, coverSlug: p.slug, href: `/blog/${p.slug}`, section: p.section, title: p.title, dek: p.dek, date: p.date, dateline: p.dateline,
    author: p.author ?? DEFAULT_AUTHOR, body: p.body, coverAlt: p.coverAlt, coverCaption: REAL_COVERS[p.slug], mins: readMins(p),
  }));
}

/**
 * Blog index, shared by /blog (Spanish) and /en/blog (English chrome and English articles, linking to /en/blog/<slug>).
 * Heading order: H1 masthead → H2 Guías → H2 featured article → H2 Noticias.
 */
export function BlogIndex({ lang = "es" }: { lang?: BlogLang }) {
  const t = lang === "en"
    ? { by: "By", min: "min read", news: "News", newsSub: "AI and startups worldwide", lead: "News · Lead story", more: "Keep reading →", guides: "Guides", guidesSub: "Classifieds · for your company", guide: "Guide", fig: "Halftone illustration of blue dots in a circle", sq: "Halftone square of blue dots", adH: "NOW AVAILABLE: a Meta AI agent for your WhatsApp.", adT: "Answers your customers day and night and sends them the link to book. Book a 30-minute call." }
    : { by: "Por", min: "min", news: "Noticias", newsSub: "IA y startups del mundo", lead: "Noticias · Nota principal", more: "Seguir leyendo →", guides: "Guías", guidesSub: "Clasificados · para tu compañía", guide: "Guía", fig: "Ilustración de puntos azules de semitono en forma de círculo", sq: "Cuadrado de puntos azules de semitono", adH: "SE OFRECE agente de IA de Meta para tu WhatsApp.", adT: "Responde a tus clientes de día y de noche y les envía el enlace para agendar. Agenda una llamada de 30 minutos." };
  const day = (iso: string) => dateMid(iso, lang) ?? fecha(iso);
  const Byline = ({ p }: { p: Item }) => <p className="np-by">{p.dateline ?? t.news} · {t.by} {p.author} · {p.mins} {t.min}</p>;
  const items = itemsFor(lang);
  const noticias = items.filter((p) => p.section === "Noticias");
  const guias = items.filter((p) => p.section === "Guías");
  const [lead, ...rest] = noticias;
  return (
    <div className="np" lang={lang === "en" ? "en" : undefined}>
      <div className="np-page" id="todas">
        <Masthead lang={lang} />
        <section id="guias" className="np-band np-guias" aria-labelledby="guias-h">
          <h2 id="guias-h" className="np-label">{t.guides} <span>{t.guidesSub}</span></h2>
          <div className="np-grid">
            {guias.map((p) => (
              <article key={p.key} lang={lang}>
                <p className="np-kicker">{t.guide} · {dateShort(p.date, lang)}</p>
                <Link href={p.href}><h3 className="np-h-3">{p.title}</h3></Link>
                <p className="np-small">{p.dek}</p>
              </article>
            ))}
          </div>
          <CalendlyLink className="np-ad np-ad-cta">
            <span className="np-ad-h">{t.adH}</span>
            <span className="np-ad-t">{t.adT}</span>
          </CalendlyLink>
        </section>
        <div className="np-front np-front-1">
          <div className="np-main">
            <article className="np-lead np-band">
              <p className="np-kicker">{t.lead}</p>
              <Link href={lead.href} lang={lang}><h2 className="np-h-lead">{lead.title}</h2></Link>
              <p className="np-dek" lang={lang}>{lead.dek}</p>
              <Byline p={lead} />
              <div className="np-cols np-cols-3" lang={lang}>
                <Md body={lead.body} limit={5} figure={lead.coverCaption ? <CoverFigure slug={lead.coverSlug} width={260} caption={lead.coverCaption} /> : <Halftone seed={3} size={170} alt={t.fig} label={`Fig. 1 · ${lead.coverAlt ?? ""}`} />} />
              </div>
              <Link className="np-more" href={lead.href}>{t.more}</Link>
            </article>
            <section id="noticias" className="np-band">
              <h2 className="np-label">{t.news} <span>{t.newsSub}</span></h2>
              <div className="np-grid">
                {rest.map((p, i) => (
                  <article key={p.key}>
                    <p className="np-kicker">{t.news} · {dateShort(p.date, lang)}</p>
                    {i % 3 === 1 && <Halftone seed={11 + i} size={96} shape="square" alt={t.sq} />}
                    <Link href={p.href} lang={lang}><h3 className="np-h-3">{p.title}</h3></Link>
                    <p className="np-small" lang={lang}>{p.dek}</p>
                    <p className="np-by">{day(p.date)}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
        <NpFooter lang={lang} />
      </div>
    </div>
  );
}
