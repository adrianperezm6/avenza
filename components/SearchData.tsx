import { SITE } from "@/lib/i18n/routes";
import type { Language } from "@/lib/search";

export function JsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export const organization = {
  "@type": "Organization", "@id": SITE + "/#organization",
  name: "Avenza", legalName: "Digital Drive Solutions LLC", url: SITE + "/",
  logo: SITE + "/logo.png", founder: { "@type": "Person", name: "Adrian Perez" },
};
export function SiteData() {
  return <JsonLd value={{ "@context": "https://schema.org", "@graph": [
    organization,
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "Avenza",
      publisher: { "@id": organization["@id"] }, inLanguage: ["es", "en"] },
  ] }} />;
}

type Crumb = [path: string, label: string];
type Info = {
  path: string; lang: Language; title: string; description: string;
  type?: "WebPage" | "CollectionPage" | "ContactPage";
  parent?: Crumb;
  service?: string;
  video?: { file: string; duration: number; summary: string };
};

export function Breadcrumbs({ path, title, lang, parent }: Pick<Info, "path" | "title" | "lang" | "parent">) {
  const home = lang === "en" ? "/en" : "/";
  if (path === home) return null;
  const trail: Crumb[] = [[home, lang === "en" ? "Home" : "Inicio"]];
  if (parent) trail.push(parent);
  trail.push([path, title.replace(/ \| Avenza$/, "")]);
  return <JsonLd value={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
    "@id": SITE + path + "#breadcrumbs", itemListElement: trail.map(([link, name], i) => ({
      "@type": "ListItem", position: i + 1, name, item: SITE + link,
    })) }} />;
}

export function PageData({ path, lang, title, description, type = "WebPage", parent, service, video }: Info) {
  const url = SITE + path;
  const home = path === "/" || path === "/en";
  const clinic = video?.file === "clinicas";
  const mainEntity = video ? {
    "@type": "VideoObject", "@id": url + "#video", name: title.replace(/ \| Avenza$/, ""),
    description: video.summary, duration: "PT" + video.duration + "S", inLanguage: clinic ? "es" : lang,
    thumbnailUrl: SITE + "/media/" + video.file + (clinic ? ".png" : "-poster.jpg"),
    contentUrl: SITE + "/media/" + video.file + ".mp4",
    // Publication dates of the corresponding media in the production repository.
    uploadDate: clinic ? "2026-12-18T04:04:46Z" : "2026-12-16T03:41:47Z",
    publisher: { "@id": organization["@id"] },
  } : service ? {
    "@type": "Service", "@id": url + "#service", name: service, description, url,
    provider: { "@id": organization["@id"] },
  } : undefined;
  return <>
    <JsonLd value={{ "@context": "https://schema.org", "@type": type, "@id": url + "#page",
      url, name: title, description, inLanguage: lang, isPartOf: { "@id": SITE + "/#website" },
      ...(home ? {} : { breadcrumb: { "@id": url + "#breadcrumbs" } }), mainEntity,
    }} />
    <Breadcrumbs path={path} lang={lang} title={title} parent={parent} />
  </>;
}
