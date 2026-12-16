import type { Metadata } from "next";
import { MiamiPage } from "@/components/MiamiPage";
import { copy } from "./copy";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/en/miami/whatsapp-ai-agent";
export const metadata: Metadata = {
  title: "Website Design & WhatsApp AI Agent in Miami | Avenza",
  description: "Bilingual website design for Miami businesses, plus an AI agent that answers email and WhatsApp in English and Spanish. From $149, with a 30-day guarantee.",
  alternates: { canonical, languages: { "es-US": "https://avenza.io/miami/agente-ia-whatsapp", "en-US": canonical, "x-default": "https://avenza.io/" } },
  openGraph: { title: "Website Design & WhatsApp AI Agent in Miami | Avenza", description: "Bilingual website design for Miami businesses, plus an AI agent that answers email and WhatsApp in English and Spanish. From $149, with a 30-day guarantee.", url: canonical, locale: "en_US", type: "website", images: [OG_IMAGE] },
};
export default function Page() { return <MiamiPage copy={copy} english />; }
