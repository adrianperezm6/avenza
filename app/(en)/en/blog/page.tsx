import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { alternatesFor } from "@/lib/i18n/routes";
import { OG_IMAGE } from "@/lib/site-metadata";

/** English blog index (English page chrome, Spanish articles). Spanish pair: /blog */
export const metadata: Metadata = {
  title: "Blog · The Avenza Journal | AI and startups",
  description: "News on artificial intelligence and startups worldwide, plus practical guides, explained for companies.",
  alternates: { ...alternatesFor("/blog", "en"), types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { title: "The Avenza Journal", description: "AI and startups worldwide, explained for companies.", type: "website", locale: "en_US", url: "https://avenza.io/en/blog", images: [OG_IMAGE] },
};

export default function EnglishBlogPage() {
  return <BlogIndex lang="en" />;
}
