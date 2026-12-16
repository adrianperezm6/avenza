import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { es } from "@/lib/i18n/es";
import { OG_IMAGE } from "@/lib/site-metadata";
import { alternatesFor } from "@/lib/i18n/routes";

const alternates = alternatesFor("/", "es");
const copy = es.meta.home;

// Static Spanish page. ?lang=en is a 301 to /en (proxy.ts).
export const metadata: Metadata = {
  ...copy,
  alternates,
  openGraph: { title: copy.title, description: copy.description, locale: "es_EC", url: "/", images: [OG_IMAGE] },
};

export default function Home() {
  const faqs = es.faqs.filter(({ q, a }) => !/precio|gratis|cuesta|costo/i.test(`${q} ${a}`));
  return <HomePage faqs={faqs} />;
}
