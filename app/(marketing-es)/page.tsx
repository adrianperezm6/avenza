import { MarketingPage, metadataFor } from "@/components/marketing/Page";

export const metadata = metadataFor("/");

export default function Page() {
  return <MarketingPage path="/" />;
}
