import { MarketingPage, metadataFor, staticSlugs } from "@/components/marketing/Page";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return staticSlugs("en");
}

export async function generateMetadata({ params }: Props) {
  return metadataFor("/en/" + (await params).slug);
}

export default async function Page({ params }: Props) {
  return <MarketingPage path={"/en/" + (await params).slug} />;
}
