import type { MetadataRoute } from "next";
import { ROUTE_PAIRS, SITE, alternatesFor } from "@/lib/i18n/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTE_PAIRS.flatMap(([es, en]) => {
    const { languages } = alternatesFor(es, "es");
    return [es, en].map(path => ({ url: SITE + path, alternates: { languages } }));
  });
}
