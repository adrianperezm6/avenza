import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import NotFound from "./(es)/not-found";
import { rootMetadata, rootViewport } from "@/lib/site-metadata";

// Same metadata unmatched URLs had before (root layout defaults).
export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <SiteShell lang="es" initialLang="es">
      <NotFound />
    </SiteShell>
  );
}
