import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { en } from "@/lib/i18n/en";
import { OG_IMAGE } from "@/lib/site-metadata";
import { alternatesFor } from "@/lib/i18n/routes";

export const metadata: Metadata = {
  title: en.meta.home.title,
  description: en.meta.home.description,
  alternates: alternatesFor("/", "en"),
  openGraph: {
    title: en.meta.home.title,
    description: en.meta.home.description,
    locale: "en_US",
    url: "/en", images: [OG_IMAGE] },
};

export default function EnglishHome() {
  const faqs = en.faqs.filter(({ q }) => !/cost|price|precio/i.test(q));
  return <HomePage faqs={faqs} />;
}
