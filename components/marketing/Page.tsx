import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { documents } from "@/lib/marketing/documents.mjs";
import { PageData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/search";
import { search } from "@/lib/marketing/search";

type Language = "es" | "en";
type DocumentData = {
  id: string;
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
  const [name, description] = search[page.id][page.lang];
  const title = page.id === "contact" && page.lang === "en" ? name : name + " | Avenza";
  return pageMetadata(page.esPath, page.lang, title, description, page.id === "blog");
}

export function MarketingPage({ path }: { path: string }) {
  const page = pages.get(path);
  if (!page) notFound();
  if (page.id === "home") preload("/marketing/valley-night.webp", { as: "image" });
  const { id, lang } = page;
  const en = lang === "en";
  const [name, description] = search[id][lang];
  const service = id.startsWith("service");
  const example = /^(sector|email)/.test(id);
  const file = id === "clinic" ? "clinicas" : ["chat", "agents"].includes(id) ? id + (en ? "-en" : "") : null;
  const video = file ? { file, duration: id === "clinic" ? 27 : 14, summary: page.description } : undefined;
  return <>
    <PageData path={path} lang={lang} title={name} description={description}
      type={id === "contact" ? "ContactPage" : ["blog","solutions"].includes(id) ? "CollectionPage" : "WebPage"}
      parent={service || example || video ? (en ? ["/en/solutions", "Solutions"] : ["/soluciones", "Soluciones"]) : undefined}
      service={service ? name : undefined} video={video} />
    {/* Only trusted prebuilt markup. The request path selects a map entry. */}
    <div className={page.className} dangerouslySetInnerHTML={{ __html: page.html }} />
  </>;
}
