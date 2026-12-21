import { MarketingPage, metadataFor, staticSlugs } from "@/components/marketing/Page";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return staticSlugs("es");
}

export async function generateMetadata({ params }: Props) {
  return metadataFor("/" + (await params).slug);
}

export default async function Page({ params }: Props) {
  return <MarketingPage path={"/" + (await params).slug} />;
}
