import type { Metadata, Viewport } from "next";
import { es } from "@/lib/i18n/es";

/** Browser chrome matches the white page background. */
export const rootViewport: Viewport = { themeColor: "#FFFFFF" };

export const SITE_URL = "https://avenza.io";

/** Absolute so link previews never depend on a deployment URL. */
export const OG_IMAGE = { url: `${SITE_URL}/og/avenza.png`, width: 1200, height: 630, alt: "Avenza" };

/** Shared by every root layout (route groups). Pages that set their own openGraph must add images: [OG_IMAGE]. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: es.meta.home.title,
  description: es.meta.home.description,
  keywords: "omnicanal,WhatsApp,correo,atención al cliente,automatización,CRM,leads,NYC",
  authors: [{ name: "Avenza" }],
  openGraph: {
    title: es.meta.home.title,
    description: es.meta.home.description,
    locale: "es_EC",
    siteName: "Avenza",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};
