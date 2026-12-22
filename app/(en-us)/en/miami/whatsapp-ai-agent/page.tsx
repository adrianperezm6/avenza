import { MiamiPage } from "@/components/MiamiPage";
import { copy } from "./copy";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("miami", "en");

export default function Page() { return <><LandingData name="miami" lang="en" /><MiamiPage copy={copy} english /></>; }
