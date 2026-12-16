import type { Metadata } from "next";
import { HowItWorks } from "@/components/HowItWorks";
import { FinalCta } from "@/components/home/Sections";
import { en } from "@/lib/i18n/en";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

/** English page, rendered in English on the server (app/(en) layout: <html lang="en">). Spanish pair: /como-funciona */
export const metadata: Metadata = {
  ...en.meta.comoFunciona,
  alternates: alternatesFor("/como-funciona", "en"),
  openGraph: { title: en.meta.comoFunciona.title, description: en.meta.comoFunciona.description, url: "https://avenza.io/en/how-it-works", type: "website", locale: "en_US", images: [OG_IMAGE] },
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorks />
      <FinalCta />
    </>
  );
}
