import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { RevealInit } from "@/components/Reveal";
import { LanguageProvider, type Lang } from "@/lib/i18n";
import ChatWidget from "@/components/ChatWidget";
import { Analytics } from "@/components/Analytics";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/**
 * <html> shell shared by the route-group root layouts. Each group passes its own lang,
 * so no layout reads request headers and pages can be prerendered.
 */
export function SiteShell({ lang, initialLang, children }: { lang: string; initialLang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${GeistSans.variable} ${instrument.variable} h-full antialiased scroll-smooth`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Avenza",
              url: "https://avenza.io",
              legalName: "Digital Drive Solutions LLC",
              logo: "https://avenza.io/logo.png",
            }),
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full flex flex-col">
        <LanguageProvider initialLang={initialLang}>
          <Navigation />
          <RevealInit />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
          <Analytics />
        </LanguageProvider>
        <VercelAnalytics />
      </body>
    </html>
  );
}
