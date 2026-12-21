import { MarketingPage, metadataFor } from "@/components/marketing/Page";

export const metadata = metadataFor("/en");

export default function Page() {
  return <MarketingPage path="/en" />;
}
