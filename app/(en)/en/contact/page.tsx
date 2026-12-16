import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { en } from "@/lib/i18n/en";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

/** English page, rendered in English on the server (app/(en) layout: <html lang="en">). Spanish pair: /contacto */
export const metadata: Metadata = {
  ...en.meta.contacto,
  alternates: alternatesFor("/contacto", "en"),
  openGraph: { title: en.meta.contacto.title, description: en.meta.contacto.description, url: "https://avenza.io/en/contact", type: "website", locale: "en_US", images: [OG_IMAGE] },
};

export default function ContactPage() {
  return <Contact />;
}
