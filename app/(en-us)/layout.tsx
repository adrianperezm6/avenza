import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { rootMetadata, rootViewport } from "@/lib/site-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/** Root layout for /en/miami (English, US); pinned to English (it used to be es, so the header/footer/widget rendered Spanish). */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en-US" initialLang="en">{children}</SiteShell>;
}
