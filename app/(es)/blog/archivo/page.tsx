import { BlogIndex } from "@/components/blog/BlogIndex";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("archive", "es");

export default function BlogPage() {
  return <><LandingData name="archive" lang="es" /><BlogIndex lang="es" /></>;
}
