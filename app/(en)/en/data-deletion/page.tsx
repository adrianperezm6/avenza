import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("deletion", "en");
export default function DeletionPage() {
  return <>
    <LandingData name="deletion" lang="en" />
    <LegalPage lang="en" title="Data deletion" updated="October 31, 2026">
      <div><h2>How to request deletion</h2><p>To ask us to delete your data, use either option below with <strong lang="es">“Eliminar mis datos”</strong> (“Delete my data”) as the subject or message.</p>
        <ul><li>Email <a href="mailto:sales@easyconnectai.net?subject=Eliminar%20mis%20datos">sales@easyconnectai.net</a></li><li>WhatsApp <a href="https://wa.me/17862758118">+1 786-275-8118</a></li></ul></div>
      <div><h2>Time frame</h2><p>We handle your request within 30 days.</p></div>
      <div><h2>Data controller</h2><p>Digital Drive Solutions LLC (Florida, United States) operates under the Avenza brand. For more details, see our <Link href="/en/privacy">privacy policy</Link>.</p></div>
    </LegalPage>
  </>;
}
