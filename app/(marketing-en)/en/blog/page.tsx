import { MarketingPage, metadataFor } from "@/components/marketing/Page";

export const metadata = metadataFor("/en/blog");

export default function Page() {
  return <MarketingPage path="/en/blog" />;
}
