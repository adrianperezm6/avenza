import type { Metadata } from "next";
import { alternatesFor, regionFor } from "./i18n/routes";
import { OG_IMAGE } from "./site-metadata";

export type Language = "es" | "en";

export function pageMetadata(esPath: string, lang: Language, title: string, description: string, feed = false): Metadata {
  const alternates = alternatesFor(esPath, lang);
  const region = regionFor(esPath);
  const locale = (language: Language) => language + "_" + (region || (language === "es" ? "EC" : "US"));
  return {
    title, description,
    alternates: {
      ...alternates,
      ...(feed && { types: { "application/rss+xml": lang === "en" ? "/en/blog/rss.xml" : "/blog/rss.xml" } }),
    },
    openGraph: {
      type: "website", siteName: "Avenza", title, description, url: alternates.canonical,
      locale: locale(lang), alternateLocale: [locale(lang === "es" ? "en" : "es")], images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
