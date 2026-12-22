import { marketingPairs } from "@/lib/marketing/routes.mjs";
import { POST_SLUGS } from "@/lib/blog/slugs";

/**
 * Spanish page ⇄ English page pairs. One source for the ES/EN switch, internal links,
 * hreflang alternates, the sitemap and the ?lang=en → /en/... 301s (proxy.ts).
 */
export const SITE = "https://avenza.io";

export const ROUTE_PAIRS: readonly (readonly [es: string, en: string])[] = [
  ...marketingPairs.map(([es, en]) => [es, en] as const),
  ["/blog/archivo", "/en/blog/archive"],
  ["/miami/agente-ia-whatsapp", "/en/miami/whatsapp-ai-agent"],
  ["/clinicas", "/en/ecuador/clinics"],
  ["/ecuador/agente-ia-whatsapp", "/en/ecuador/whatsapp-ai-agent"],
  ["/estados-unidos", "/en/us"],
  ["/privacidad", "/en/privacy"],
  ["/eliminacion-datos", "/en/data-deletion"],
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
  return /^\/blog\/[^/]+$/.test(p) && p !== "/blog/rss.xml" && p !== "/blog/archivo";
}

/**
 * Where the EN side of the ES/EN switch goes. The paired page when there is one; for a Spanish article with
 * no English version (none today: all 15 are paired), the English blog index (/en/blog), so the switch never no-ops and never 404s.
 * "translated" is false for that fallback (it is not a translation, so no hreflang on it).
 */
export function enSwitchTarget(path: string): { path: string; translated: boolean } | null {
  const en = toEn(path);
  if (en) return { path: en, translated: true };
  if (isPostPath(path)) return { path: toEn("/blog") as string, translated: false };
  return null;
}

/** Region-specific pages pair with translations serving that same market. */
export function regionFor(esPath: string) {
  if (["/miami/agente-ia-whatsapp", "/estados-unidos"].includes(esPath)) return "US";
  if (["/clinicas", "/ecuador/agente-ia-whatsapp"].includes(esPath)) return "EC";
  return null;
}

export function alternatesFor(esPath: string, lang: "es" | "en") {
  const en = toEn(esPath);
  if (!en) return { canonical: `${SITE}${esPath === "/" ? "/" : esPath}` };
  const esUrl = `${SITE}${esPath}`;
  const enUrl = `${SITE}${en}`;
  const country = regionFor(esPath);
  const region = country ? "-" + country : "";
  return {
    canonical: lang === "en" ? enUrl : esUrl,
    languages: { ["es" + region]: esUrl, ["en" + region]: enUrl, "x-default": esPath === "/estados-unidos" ? enUrl : esUrl },
  };
}
