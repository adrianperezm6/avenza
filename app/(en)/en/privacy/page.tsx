import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("privacy", "en");
const email = "sales@easyconnectai.net";
export default function PrivacyPage() {
  return <>
    <LandingData name="privacy" lang="en" />
    <LegalPage lang="en" title="Privacy policy" updated="October 31, 2026">
      <div><h2>Data controller</h2><p>Digital Drive Solutions LLC (Florida, United States), operating under the Avenza brand, is the data controller. Contact us at <a href={`mailto:${email}`}>{email}</a>.</p></div>
      <div><h2>Data we process</h2><p>Through the WhatsApp Business Platform (Meta), we process phone numbers, names, message content and information about connected business accounts. We use this data solely to provide the AI agent service on behalf of our business customers.</p></div>
      <div><h2>Data processors</h2><ul><li>Vercel Inc. hosts the website and service.</li><li>Anthropic PBC provides the AI model the agent uses.</li></ul></div>
      <div><h2>We do not sell data</h2><p>We do not sell personal data. We only share data with authorities when required by law.</p></div>
      <div><h2>Retention</h2><p>We keep only the data needed to provide the service, and only for as long as it is necessary to do so.</p></div>
      <div><h2>Security</h2><p>We take reasonable technical and organizational measures to protect data against unauthorized access, loss or alteration.</p></div>
      <div><h2>Your rights</h2><p>You can request access to, correction of or deletion of your data by writing to <a href={`mailto:${email}`}>{email}</a>.</p></div>
      <div><h2>How to delete your data</h2><p>Follow the instructions on our <Link href="/en/data-deletion">data deletion page</Link>.</p></div>
    </LegalPage>
  </>;
}
