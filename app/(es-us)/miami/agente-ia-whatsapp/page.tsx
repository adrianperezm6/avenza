import type { Metadata } from "next";
import { MiamiPage } from "@/components/MiamiPage";
import { copy } from "./copy";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/miami/agente-ia-whatsapp";
export const metadata: Metadata = {
  title: "Página web y agente de IA para WhatsApp en Miami | Avenza",
  description: "Diseño web en español e inglés para compañías de Miami, con un agente de IA que responde por correo y WhatsApp. Desde $149, con garantía de 30 días.",
  alternates: { canonical, languages: { "es-US": canonical, "en-US": "https://avenza.io/en/miami/whatsapp-ai-agent", "x-default": "https://avenza.io/" } },
  openGraph: { title: "Página web y agente de IA para WhatsApp en Miami | Avenza", description: "Diseño web en español e inglés para compañías de Miami, con un agente de IA que responde por correo y WhatsApp. Desde $149, con garantía de 30 días.", url: canonical, locale: "es_US", type: "website", images: [OG_IMAGE] },
};
export default function Page() { return <MiamiPage copy={copy} />; }
