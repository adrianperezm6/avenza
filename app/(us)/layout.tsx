import "../globals.css";
import { UsShell } from "@/components/us/UsShell";
import { rootMetadata, rootViewport } from "@/lib/site-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/** Root layout for /en/us (English, US cold-email landing page). */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <UsShell>{children}</UsShell>;
}
