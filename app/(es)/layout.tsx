import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { rootMetadata, rootViewport } from "@/lib/site-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/** Root layout for Spanish pages. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="es" initialLang="es">{children}</SiteShell>;
}
