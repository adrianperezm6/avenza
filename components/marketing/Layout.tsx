import { SiteData } from "@/components/SearchData";
import { brandFonts } from "@/lib/brand-fonts";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { Analytics } from "@/components/Analytics";
import { Controls } from "./Controls";
import "./marketing.css";

export function MarketingLayout({ lang, children }: {
  lang: "es" | "en";
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} className={brandFonts}>
      <body id="top">
        <SiteData />
        {children}
        <Analytics />
        <Controls lang={lang} />
        <VercelAnalytics />
      </body>
    </html>
  );
}
