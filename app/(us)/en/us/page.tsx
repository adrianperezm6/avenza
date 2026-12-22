import { UsLanding } from "@/components/us/UsLanding";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("usa", "en");

export default function Page() {
  return <><LandingData name="usa" lang="en" /><UsLanding /></>;
}
