import { PageData } from "./SearchData";
import { landingInfo, type LandingKey } from "@/lib/landing-pages";
import type { Language } from "@/lib/search";

export function LandingData({ name, lang }: { name: LandingKey; lang: Language }) {
  const info = landingInfo(name, lang);
  const archive = name === "archive";
  return <PageData {...info} type={archive ? "CollectionPage" : "WebPage"}
    parent={archive ? [lang === "en" ? "/en/blog" : "/blog", "Blog"] : undefined}
    service={name === "clinics" || name === "usa" || (lang === "en" && name === "ecuador") ? info.title : undefined} />;
}
