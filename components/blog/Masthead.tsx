import Link from "next/link";
import { CalendlyLink } from "@/components/Buttons";
import { fechaLarga, corta, posts } from "@/lib/blog";

type BlogLang = "es" | "en";
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EN_MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const EN_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export function dateLong(iso: string, lang: BlogLang) {
  if (lang === "es") return fechaLarga(iso);
  const [y, m, d] = iso.split("-").map(Number);
  return `${EN_DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${EN_MONTHS_LONG[m - 1]} ${d}, ${y}`;
}
export function dateShort(iso: string, lang: BlogLang) {
  if (lang === "es") return corta(iso);
  const [, m, d] = iso.split("-").map(Number);
  return `${EN_MONTHS[m - 1]} ${d}`;
}
export function dateMid(iso: string, lang: BlogLang) {
  const [y, m, d] = iso.split("-").map(Number);
  return lang === "es" ? undefined : `${EN_MONTHS_LONG[m - 1]} ${d}, ${y}`;
}

export const BLOG_NAME: Record<BlogLang, string> = { es: "El Diario de Avenza", en: "The Avenza Journal" };

/** Newspaper masthead. On the blog index the title is the page H1; on articles (small) it stays a link. */
export function Masthead({ small, lang = "es" }: { small?: boolean; lang?: BlogLang }) {
  const today = posts[0]?.date ?? "2026-10-31";
  const n = posts.filter((p) => p.section === "Noticias").length, g = posts.length - n;
  const base = lang === "en" ? "/en/blog" : "/blog";
  const archive = lang === "en" ? "/en/blog/archive" : "/blog/archivo";
  const t = lang === "en"
    ? { motto: "“AI and startups from around the world, explained for your company.”", sections: "Sections", all: "All", news: "News", guides: "Guides", edition: "Latest edition", founder: "Adrian Perez, founder" }
    : { motto: "“IA y startups del mundo, explicadas para tu compañía.”", sections: "Secciones", all: "Todas", news: "Noticias", guides: "Guías", edition: "Última edición", founder: "Adrian Perez, fundador" };
  const cls = small ? "np-title np-title-sm" : "np-title";
  return (
    <header className="np-mast">
      <div className="np-meta np-rule-b"><span>VOL. I · No. 1</span><span className="np-motto">{t.motto}</span><span>{dateLong(today, lang)}</span></div>
      {small ? (
        <Link href={base} className={cls}>{BLOG_NAME[lang]}</Link>
      ) : (
        <h1 className={cls}>{BLOG_NAME[lang]}</h1>
      )}
      <nav className="np-data np-rule-t np-rule-b2" aria-label={t.sections}>
        <Link href={`${archive}#todas`}>{t.all} {posts.length}</Link><Link href={`${archive}#guias`}>{t.guides} {g}</Link><Link href={`${archive}#noticias`}>{t.news} {n}</Link>
        <span>{t.edition} {dateShort(today, lang)}</span><a href={lang === "en" ? "/en/blog/rss.xml" : "/blog/rss.xml"}>RSS</a><span>{t.founder}</span>
      </nav>
    </header>
  );
}
export function NpFooter({ lang = "es" }: { lang?: BlogLang }) {
  return <footer className="np-foot np-meta np-rule-t"><span>{BLOG_NAME[lang]}</span><CalendlyLink className="">{lang === "en" ? "Avenza · Book a 30-minute call" : "Avenza · Agenda una llamada de 30 minutos"}</CalendlyLink><a href={lang === "en" ? "/en/blog/rss.xml" : "/blog/rss.xml"}>RSS</a></footer>;
}
