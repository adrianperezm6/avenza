import "../globals.css";
import type { Metadata } from "next";
import { brandFonts } from "@/lib/brand-fonts";
import { chosenLang } from "@/lib/panel/account";
import { rootViewport } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: { default: "Panel de Avenza", template: "%s · Avenza" },
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};
export const viewport = rootViewport;

/** Customer panel. No chat widget and no Amplitude: these pages show our customers' private conversations. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={(await chosenLang()) ?? "es"} className={`${brandFonts} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
