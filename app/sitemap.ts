import type { MetadataRoute } from "next";
import { ROUTE_PAIRS, SITE } from "@/lib/i18n/routes";

/** Spanish and English URLs; paired pages list each other as hreflang alternates (es, en, x-default). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paired = ROUTE_PAIRS.filter(([es]) => !es.startsWith("/miami")).flatMap(([es, en]) => {
    const languages = { es: `${SITE}${es}`, en: `${SITE}${en}`, "x-default": `${SITE}${es}` };
    return [
      { url: `${SITE}${es}`, alternates: { languages } },
      { url: `${SITE}${en}`, alternates: { languages } },
    ];
  });
  const miami = { "es-US": `${SITE}/miami/agente-ia-whatsapp`, "en-US": `${SITE}/en/miami/whatsapp-ai-agent`, "x-default": `${SITE}/` };
  const single = ["/clinicas", "/ecuador/agente-ia-whatsapp", "/en/us", "/privacidad", "/eliminacion-datos"].map((path) => ({ url: `${SITE}${path}` }));
  return [
    ...paired,
    { url: miami["es-US"], alternates: { languages: miami } },
    { url: miami["en-US"], alternates: { languages: miami } },
    ...single,
  ];
}
