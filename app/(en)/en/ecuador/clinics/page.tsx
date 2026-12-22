import Link from "next/link";
import { MarketGuide } from "@/components/MarketGuide";
import { landingMetadata } from "@/lib/landing-pages";
import { CLINIC_DEMO, whatsappLink } from "@/lib/sales";

export const metadata = landingMetadata("clinics", "en");
export default function ClinicGuide() {
  return <MarketGuide market="clinics" heading="WhatsApp for clinics in Ecuador, even after closing"
    intro="Patients can ask about hours and request an appointment while the front desk is closed. Your team checks the calendar and confirms each visit. Medical questions go to a person on your team."
    cta={["Request a 10-minute demo", CLINIC_DEMO || whatsappLink("Hi Adrian, could we arrange a 10-minute WhatsApp demo for my clinic in Ecuador?")]}>
    <h2>What happens to a Sunday message?</h2>
    <p>A patient asks at 9 PM if the clinic opens on Saturdays. The assistant shares the hours and records a request for Saturday at 10 AM. On Monday, reception checks availability before replying. See the <Link href="/en/clinic-demo">27-second clinic demo</Link> with Spanish messages and an English summary.</p>
    <h2>Setting up one location</h2>
    <ol>
      <li>We check whether your WhatsApp Business account has access to the Meta agent in your market. If it is ineligible, we do not charge for setup.</li>
      <li>You choose the location and who receives requests. We add your hours, address and ten common questions, then test twenty inquiries and the handoff to reception.</li>
      <li>Avenza prepares the assistant within 48 hours of receiving payment, the complete information and agreed access. You approve the replies before activation.</li>
      <li>On day three, we review the first conversations together and count how many requests came in after hours.</li>
    </ol>
    <h2>What does the clinic plan cost?</h2>
    <p>One location costs US$149 to set up for the first ten clients, then US$199. Monthly adjustments are optional at US$39. You pay Meta directly for usage. If the assistant does not respond properly within the first 30 days, Avenza refunds the setup fee.</p>
    <p><a href={whatsappLink("Hi Adrian, can we check my clinic’s WhatsApp Business eligibility and request a setup invoice for one location?")}>Check eligibility and request an invoice</a>. The <Link href="/clinicas" hrefLang="es-EC">original Spanish offer</Link> also lists available payment options.</p>
    <h2>What should I bring to the demo?</h2>
    <p>Bring an example of a common scheduling question. Use fictional details and leave out any patient information. Compare the <Link href="/en/clinics">WhatsApp conversation</Link> with the <Link href="/en/clinics-email">email acknowledgment</Link> your front desk can send.</p>
  </MarketGuide>;
}
