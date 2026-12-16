import type { Metadata } from "next";
import { Results } from "@/components/Results";
import { FinalCta } from "@/components/home/Sections";
import { en } from "@/lib/i18n/en";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

/** English page, rendered in English on the server (app/(en) layout: <html lang="en">). Spanish pair: /resultados */
export const metadata: Metadata = {
  ...en.meta.resultados,
  alternates: alternatesFor("/resultados", "en"),
  openGraph: { title: en.meta.resultados.title, description: en.meta.resultados.description, url: "https://avenza.io/en/results", type: "website", locale: "en_US", images: [OG_IMAGE] },
};

export default function ResultsPage() {
  return (
    <>
      <Results />
      <FinalCta />
    </>
  );
}
