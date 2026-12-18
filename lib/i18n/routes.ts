import { POST_SLUGS } from "@/lib/blog/slugs";

/**
 * Spanish page ⇄ English page pairs. One source for the ES/EN switch, internal links,
 * hreflang alternates, the sitemap and the ?lang=en → /en/... 301s (proxy.ts).
 * Pages missing here have no English URL yet (privacy, data deletion, Ecuador...).
 */
export const SITE = "https://avenza.io";

export const ROUTE_PAIRS: readonly (readonly [es: string, en: string])[] = [
  ["/", "/en"],
  ["/soluciones", "/en/solutions"],
  ["/como-funciona", "/en/how-it-works"],
  ["/resultados", "/en/results"],
  ["/blog", "/en/blog"],
  ["/contacto", "/en/contact"],
  ["/miami/agente-ia-whatsapp", "/en/miami/whatsapp-ai-agent"],
  // Blog articles: /blog/<slug-es> ⇄ /en/blog/<slug-en> (CMO's English translations)
  ...POST_SLUGS.map(([es, en]) => [`/blog/${es}`, `/en/blog/${en}`] as const),
];

const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";

/** English URL for a Spanish path, or null when that page has no English version. */
export function toEn(esPath: string): string | null {
  const p = clean(esPath);
  return ROUTE_PAIRS.find(([es]) => es === p)?.[1] ?? null;
}

/** Spanish URL for an English path, or null. */
export function toEs(enPath: string): string | null {
  const p = clean(enPath);
  return ROUTE_PAIRS.find(([, en]) => en === p)?.[0] ?? null;
}

/** The same page in the other language, or null. */
export function pairOf(path: string): { lang: "es" | "en"; path: string } | null {
  const en = toEn(path);
  if (en) return { lang: "en", path: en };
  const es = toEs(path);
  if (es) return { lang: "es", path: es };
  return null;
}

/** A Spanish article page (/blog/<slug>). */
export function isPostPath(path: string): boolean {
  const p = clean(path);
  return /^\/blog\/[^/]+$/.test(p) && p !== "/blog/rss.xml";
}

/**
 * Where the EN side of the ES/EN switch goes. The paired page when there is one; for a Spanish article with
 * no English version (none today: all 15 are paired), the English blog index (/en/blog), so the switch never no-ops and never 404s.
 * "translated" is false for that fallback (it is not a translation, so no hreflang on it).
 */
export function enSwitchTarget(path: string): { path: string; translated: boolean } | null {
  const en = toEn(path);
  if (en) return { path: en, translated: true };
  // The Spanish clinic offer has no English counterpart. Link to the English home page.
  if (clean(path) === "/clinicas") return { path: "/en", translated: false };
  if (isPostPath(path)) return { path: toEn("/blog") as string, translated: false };
  return null;
}

/** metadata.alternates for one page of a pair: canonical + hreflang es / en / x-default (Spanish). */
export function alternatesFor(esPath: string, lang: "es" | "en") {
  const en = toEn(esPath);
  if (!en) return { canonical: `${SITE}${esPath === "/" ? "/" : esPath}` };
  const esUrl = `${SITE}${esPath}`;
  const enUrl = `${SITE}${en}`;
  return {
    canonical: lang === "en" ? enUrl : esUrl,
    languages: { es: esUrl, en: enUrl, "x-default": esUrl },
  };
}
