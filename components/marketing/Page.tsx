import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { documents } from "@/lib/marketing/documents.mjs";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

type Language = "es" | "en";
type DocumentData = {
  id: string;
  title: string;
  description: string;
  esPath: string;
  lang: Language;
  html: string;
  className: string;
};

const pages: ReadonlyMap<string, DocumentData> = documents;

export function staticSlugs(lang: Language) {
  return [...pages].flatMap(([path, page]) => {
    if (page.lang !== lang || page.id === "home" || page.id === "blog") return [];
    return [{ slug: path.slice(path.lastIndexOf("/") + 1) }];
  });
}

export function metadataFor(path: string): Metadata {
  const page = pages.get(path);
  if (!page) notFound();
  const { title, description, esPath, lang } = page;
  return {
    title,
    description,
    alternates: {
      ...alternatesFor(esPath, lang),
      ...(page.id === "blog" && { types: { "application/rss+xml": "/blog/rss.xml" } }),
    },
    openGraph: {
      title, description, type: "website", siteName: "Avenza",
      locale: lang === "es" ? "es_EC" : "en_US", url: path, images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export function MarketingPage({ path }: { path: string }) {
  const page = pages.get(path);
  if (!page) notFound();
  if (page.id === "home") preload("/marketing/valley.webp", { as: "image" });
  // Only prebuilt template output goes here. Request parameters select a map entry
  // and are never interpolated into the markup.
  return <div className={page.className} dangerouslySetInnerHTML={{ __html: page.html }} />;
}
