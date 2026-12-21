import { brandFonts } from "@/lib/brand-fonts";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Analytics } from "@/components/Analytics";
import { Controls } from "./Controls";
import "./marketing.css";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Avenza",
  url: "https://avenza.io",
  legalName: "Digital Drive Solutions LLC",
  logo: "https://avenza.io/logo.png",
};

export function MarketingLayout({ lang, children }: {
  lang: "es" | "en";
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={brandFonts}>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        {children}
        <Analytics />
        <Controls lang={lang} />
        <VercelAnalytics />
      </body>
    </html>
  );
}
