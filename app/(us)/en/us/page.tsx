import type { Metadata } from "next";
import { UsLanding } from "@/components/us/UsLanding";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/en/us";
const title = "Meta AI Agent for WhatsApp, Ready in 48 Hours | Avenza";
const description =
  "Avenza sets up your Meta AI agent, ready in 48 hours. It answers WhatsApp and email in English, and in Spanish if you need it. From $149, with a 30-day refund.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, locale: "en_US", siteName: "Avenza", type: "website", url: canonical, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
};

export default function Page() {
  return <UsLanding />;
}
