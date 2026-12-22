import { BlogIndex } from "@/components/blog/BlogIndex";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("archive", "en");

export default function EnglishBlogPage() {
  return <><LandingData name="archive" lang="en" /><BlogIndex lang="en" /></>;
}
