import { MarketingLayout } from "@/components/marketing/Layout";
import { rootMetadata, rootViewport } from "@/lib/site-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <MarketingLayout lang="es">{children}</MarketingLayout>;
}
