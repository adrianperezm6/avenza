import { MiamiPage } from "@/components/MiamiPage";
import { copy } from "./copy";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("miami", "es");

export default function Page() { return <><LandingData name="miami" lang="es" /><MiamiPage copy={copy} /></>; }
