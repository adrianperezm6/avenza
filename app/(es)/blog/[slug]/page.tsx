import { articleSearch } from "@/lib/blog/seo";
import { Breadcrumbs, JsonLd } from "@/components/SearchData";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts, getPost, fecha, readMins, DEFAULT_AUTHOR } from "@/lib/blog";
import { Masthead, NpFooter } from "@/components/blog/Masthead";
import { Halftone } from "@/components/blog/Halftone";
import { CoverFigure } from "@/components/blog/CoverFigure";
import { COVERS, coverUrl } from "@/lib/blog/covers";
import { Md } from "@/components/blog/Md";
import { alternatesFor } from "@/lib/i18n/routes";

/** Artículos con portada real (PNG en public/blog/og) en vez del semitono generado. Valor = pie de foto. */
const REAL_COVERS: Record<string, string> = {
  "google-agente-gemini-companias-minis": "Un agente conectado a un correo, un chat y un documento, con dos minis, dibujado con puntos azules",
};

export const dynamicParams = false;
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug); if (!p) return {};
  const { title, description } = articleSearch(p.slug, "es", p.title, p.dek);
  return {
    title: title + " | Avenza", description,
    alternates: alternatesFor(`/blog/${p.slug}`, "es"),
    authors: [{ name: "Adrian Perez" }],
    twitter: { card: "summary_large_image", title, description, images: [{ url: coverUrl(p.slug), alt: COVERS[p.slug].alt }] },
    openGraph: { siteName: "Avenza", title, description, url: `https://avenza.io/blog/${p.slug}`, images: [{ url: coverUrl(p.slug), width: 1200, height: 630, alt: COVERS[p.slug].alt }], type: "article", publishedTime: `${p.date}T00:00:00-04:00`, authors: ["Adrian Perez"], locale: "es_EC" },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug); if (!p) notFound();
  const url = `https://avenza.io/blog/${p.slug}`;
  const { title, description } = articleSearch(p.slug, "es", p.title, p.dek);
  const ld = {
    "@context": "https://schema.org", "@type": p.section === "Noticias" ? "NewsArticle" : "Article",
    headline: p.title, description, datePublished: `${p.date}T00:00:00-04:00`, dateModified: `${p.date}T00:00:00-04:00`, inLanguage: "es",
    mainEntityOfPage: url, image: { "@type": "ImageObject", url: coverUrl(p.slug), width: 1200, height: 630, caption: COVERS[p.slug].alt },
    author: { "@type": "Person", name: (p.author ?? DEFAULT_AUTHOR).split(",")[0], jobTitle: "fundador" },
    publisher: { "@type": "Organization", "@id": "https://avenza.io/#organization", name: "Avenza", logo: { "@type": "ImageObject", url: "https://avenza.io/logo.png" } },
    citation: p.sources.map((s) => s.url),
  };
  const others = posts.filter(x => x.slug !== p.slug).sort((a, b) => Number(b.section === p.section) - Number(a.section === p.section)).slice(0, 3);
  return (
    <div className="np">
      <JsonLd value={ld} />
      <Breadcrumbs path={"/blog/" + p.slug} title={title} lang="es" parent={["/blog", "El Diario de Avenza"]} />
      <div className="np-page">
        <Masthead small />
        <article className="np-article">
          <p className="np-kicker">{p.section}{p.dateline ? ` · ${p.dateline}` : ""}</p>
          <h1 className="np-h-article">{p.title}</h1>
          <p className="np-dek np-dek-lg">{p.dek}</p>
          <p className="np-by np-rule-t np-rule-b">Por {p.author ?? DEFAULT_AUTHOR} · {fecha(p.date)} · {readMins(p)} min de lectura</p>
          <div className="np-cover">{REAL_COVERS[p.slug] ? <CoverFigure slug={p.slug} width="min(100%, 560px)" caption={REAL_COVERS[p.slug]} /> : <Halftone seed={p.slug.length} size={200} alt="Ilustración de puntos azules de semitono en forma de círculo" label={p.coverAlt} />}</div>
          <div className="np-cols np-cols-article"><Md body={p.body} /></div>
          {!p.body.includes("## Fuentes") && p.sources.length > 0 && <section className="np-sources np-rule-t">
            <h2 className="np-label">Fuentes</h2>
            <ol>{p.sources.map((s) => <li key={s.url + s.title}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ol>
          </section>}
          {p.section === "Guías" && <p className="np-by np-rule-t" style={{ paddingTop: 10 }}>Conoce el <Link href="/atencion" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>agente de IA de Avenza para WhatsApp</Link> · Más guías: {posts.filter((g) => g.section === "Guías" && g.slug !== p.slug).map((g, i) => <span key={g.slug}>{i ? " · " : ""}<Link href={`/blog/${g.slug}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{articleSearch(g.slug, "es", g.title, g.dek).title}</Link></span>)}</p>}
        </article>
        <section className="np-band">
          <h3 className="np-label">Más en el Diario</h3>
          <div className="np-grid">{others.map((o) => <article key={o.slug}><Link href={`/blog/${o.slug}`}><h4 className="np-h-3">{o.title}</h4></Link><p className="np-by">{o.section} · {fecha(o.date)}</p></article>)}</div>
        </section>
        <NpFooter />
      </div>
    </div>
  );
}
