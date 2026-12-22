import { SiteData } from "@/components/SearchData";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/lib/i18n";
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
 * <html> shell for /en/us only. Language is pinned to English (lang="en-US", provider initialLang="en"),
 * no ES/EN toggle, and the chat widget is the "us" variant (954 line, Adrian answers).
 */
export function UsShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${GeistSans.variable} ${instrument.variable} h-full antialiased scroll-smooth`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <SiteData />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <LanguageProvider initialLang="en">
          {children}
          <ChatWidget variant="us" />
          <Analytics />
        </LanguageProvider>
        <VercelAnalytics />
      </body>
    </html>
  );
}
