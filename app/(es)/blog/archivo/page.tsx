import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "Blog · El Diario de Avenza | IA y startups",
  description: "Noticias de inteligencia artificial y startups del mundo, y guías prácticas, explicadas para compañías.",
  alternates: { ...alternatesFor("/blog/archivo", "es"), types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { title: "El Diario de Avenza", description: "IA y startups del mundo, explicadas para compañías.", type: "website", locale: "es_EC", images: [OG_IMAGE] },
};

export default function BlogPage() {
  return <BlogIndex lang="es" />;
}
