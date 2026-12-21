import { MarketingPage, metadataFor } from "@/components/marketing/Page";

export const metadata = metadataFor("/blog");

export default function Page() {
  return <MarketingPage path="/blog" />;
}
