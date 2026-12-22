import { articleSearch } from "@/lib/blog/seo";
import { Breadcrumbs, JsonLd } from "@/components/SearchData";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { readMins, DEFAULT_AUTHOR } from "@/lib/blog";
import { postsEn, getPostEn } from "@/lib/blog/en";
import { Masthead, NpFooter, dateMid } from "@/components/blog/Masthead";
import { Halftone } from "@/components/blog/Halftone";
import { CoverFigure } from "@/components/blog/CoverFigure";
import { coverUrl } from "@/lib/blog/covers";
import { Md } from "@/components/blog/Md";
import { alternatesFor } from "@/lib/i18n/routes";

/** English article page. Spanish pair: /blog/<esSlug> (CMO's translations in lib/blog/posts-en.ts). */
export const dynamicParams = false;
export function generateStaticParams() { return postsEn.map((p) => ({ slug: p.slug })); }

const SECTION: Record<string, string> = { Noticias: "News", "Guías": "Guides" };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPostEn((await params).slug); if (!p) return {};
  const url = `https://avenza.io/en/blog/${p.slug}`;
  const img = { url: coverUrl(p.esSlug), width: 1200, height: 630, alt: p.coverAltOg };
  const { title, description } = articleSearch(p.esSlug, "en", p.title, p.metaDescription);
  return {
    title: title + " | Avenza", description,
    alternates: alternatesFor(`/blog/${p.esSlug}`, "en"),
    authors: [{ name: "Adrian Perez" }],
    twitter: { card: "summary_large_image", title, description, images: [{ url: img.url, alt: img.alt }] },
    openGraph: { siteName: "Avenza", title, description, url, images: [img], type: "article", publishedTime: `${p.date}T00:00:00-04:00`, authors: ["Adrian Perez"], locale: "en_US" },
  };
}

export default async function EnglishPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPostEn((await params).slug); if (!p) notFound();
  const url = `https://avenza.io/en/blog/${p.slug}`;
  const { title, description } = articleSearch(p.esSlug, "en", p.title, p.metaDescription);
  const ld = {
    "@context": "https://schema.org", "@type": p.section === "Noticias" ? "NewsArticle" : "Article",
    headline: p.title, description, datePublished: `${p.date}T00:00:00-04:00`, dateModified: `${p.date}T00:00:00-04:00`, inLanguage: "en",
    mainEntityOfPage: url, image: { "@type": "ImageObject", url: coverUrl(p.esSlug), width: 1200, height: 630, caption: p.coverAltOg },
    author: { "@type": "Person", name: (p.author ?? DEFAULT_AUTHOR).split(",")[0], jobTitle: "founder" },
    publisher: { "@type": "Organization", "@id": "https://avenza.io/#organization", name: "Avenza", logo: { "@type": "ImageObject", url: "https://avenza.io/logo.png" } },
    citation: p.sources.map((s) => s.url),
  };
  const others = postsEn.filter(x => x.slug !== p.slug).sort((a, b) => Number(b.section === p.section) - Number(a.section === p.section)).slice(0, 3);
  return (
    <div className="np" lang="en">
      <JsonLd value={ld} />
      <Breadcrumbs path={"/en/blog/" + p.slug} title={title} lang="en" parent={["/en/blog", "The Avenza Journal"]} />
      <div className="np-page">
        <Masthead small lang="en" />
        <article className="np-article">
          <p className="np-kicker">{SECTION[p.section]}{p.dateline ? ` · ${p.dateline}` : ""}</p>
          <h1 className="np-h-article">{p.title}</h1>
          <p className="np-dek np-dek-lg">{p.dek}</p>
          <p className="np-by np-rule-t np-rule-b">By {p.author ?? DEFAULT_AUTHOR} · {dateMid(p.date, "en")} · {readMins(p)} min read</p>
          <div className="np-cover">{p.coverCaption ? <CoverFigure slug={p.esSlug} width="min(100%, 560px)" caption={p.coverCaption} /> : <Halftone seed={p.esSlug.length} size={200} alt="Halftone illustration of blue dots in a circle" label={p.coverAlt} />}</div>
          <div className="np-cols np-cols-article"><Md body={p.body} /></div>
          {!p.body.includes("## Sources") && p.sources.length > 0 && <section className="np-sources np-rule-t">
            <h2 className="np-label">Sources</h2>
            <ol>{p.sources.map((s) => <li key={s.url + s.title}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ol>
          </section>}
          {p.section === "Guías" && <p className="np-by np-rule-t" style={{ paddingTop: 10 }}>Meet <Link href="/en/messaging" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>Avenza&apos;s AI agent for WhatsApp</Link> · More guides: {postsEn.filter((g) => g.section === "Guías" && g.slug !== p.slug).map((g, i) => <span key={g.slug}>{i ? " · " : ""}<Link href={`/en/blog/${g.slug}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{articleSearch(g.esSlug, "en", g.title, g.dek).title}</Link></span>)}</p>}
          <p className="np-by np-rule-t" style={{ paddingTop: 10 }}><Link className="np-more" href="/en/blog">← Back to The Avenza Journal</Link></p>
        </article>
        <section className="np-band">
          <h3 className="np-label">More in the Journal</h3>
          <div className="np-grid">{others.map((o) => <article key={o.slug}><Link href={`/en/blog/${o.slug}`}><h4 className="np-h-3">{o.title}</h4></Link><p className="np-by">{SECTION[o.section]} · {dateMid(o.date, "en")}</p></article>)}</div>
        </section>
        <NpFooter lang="en" />
      </div>
    </div>
  );
}
