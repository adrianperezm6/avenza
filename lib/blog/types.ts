export type Section = "Noticias" | "Guías";
export type Source = { title: string; url: string };
/** Un artículo. Se genera desde los borradores del CMO (frontmatter YAML + markdown) con
 *  /workspace/avenza-blog/convert.mjs, o se escribe a mano con esta forma. */
export type Post = {
  slug: string;
  section: Section;
  title: string;
  dek: string; // summary: bajada y meta description
  date: string; // YYYY-MM-DD
  dateline?: string; // solo Noticias
  author?: string; // por defecto "Adrian Perez, fundador"
  coverAlt?: string;
  coverBrief?: string; // encargo de portada (imagen pendiente)
  /** Markdown: párrafos, ## H2, > citas (multilínea), - listas, tablas |, **negrita**, [enlace](url).
   *  "> **Qué significa para tu compañía**" se muestra como recuadro de acento. */
  body: string;
  sources: Source[];
};
export const DEFAULT_AUTHOR = "Adrian Perez, fundador";

/** Traducción al inglés de un artículo (CMO, /workspace/avenza/blog-en). `esSlug` = slug del original en español. */
export type PostEn = {
  slug: string; // slug en inglés (/en/blog/<slug>)
  esSlug: string;
  section: Section; // misma sección del original ("Noticias" | "Guías"); se muestra como News / Guides
  title: string;
  seoTitle: string;
  dek: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  date: string;
  dateline?: string;
  author: string;
  coverAlt: string; // pie de la figura (portada de semitono)
  coverAltOg: string; // alt de la imagen OG / JSON-LD
  coverCaption?: string; // solo portadas reales (Gemini)
  body: string;
  sources: Source[];
};
