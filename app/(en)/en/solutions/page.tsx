import type { Metadata } from "next";
import { Solutions } from "@/components/Solutions";
import { FinalCta } from "@/components/home/Sections";
import { en } from "@/lib/i18n/en";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

/** English page, rendered in English on the server (app/(en) layout: <html lang="en">). Spanish pair: /soluciones */
export const metadata: Metadata = {
  ...en.meta.soluciones,
  alternates: alternatesFor("/soluciones", "en"),
  openGraph: { title: en.meta.soluciones.title, description: en.meta.soluciones.description, url: "https://avenza.io/en/solutions", type: "website", locale: "en_US", images: [OG_IMAGE] },
};

export default function SolutionsPage() {
  return (
    <>
      <Solutions />
      <FinalCta />
    </>
  );
}
