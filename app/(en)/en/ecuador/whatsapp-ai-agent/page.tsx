import Link from "next/link";
import { MarketGuide } from "@/components/MarketGuide";
import { landingMetadata } from "@/lib/landing-pages";

export const metadata = landingMetadata("ecuador", "en");
export default function EcuadorGuide() {
  return <MarketGuide market="ecuador" heading="WhatsApp AI agents for businesses in Ecuador"
    intro="A customer in Quito asks about availability after closing. By morning, your team can see the item they wanted, their preferred location and what still needs an answer. Avenza connects WhatsApp and email so your staff can pick up the conversation."
    cta={["Schedule a 30-minute call", "/en/contact"]}>
    <h2>When do you need more than a chatbot?</h2>
    <p>A menu works for predictable questions like opening hours. An AI assistant can also interpret a follow-up, ask for missing details and look up availability in a connected system. If a customer switches to email, the person helping them can see the earlier discussion.</p>
    <p>For example, a shopper in Guayaquil might ask for a blue jacket and then write “medium, downtown.” With a connected catalog, the assistant can check the size and location. The store team confirms whether the item is on hold. Compare <Link href="/en/blog/ai-agent-vs-chatbot">AI agents and rule-based chatbots</Link>.</p>
    <h2>Which inquiries can your team delegate?</h2>
    <p><strong>Clinics.</strong> Share hours, collect preferred appointment times and let reception confirm. See the <Link href="/en/ecuador/clinics">clinic setup for Ecuador</Link>.</p>
    <p><strong>Real estate.</strong> Ask about the area, budget and kind of property. Pass a qualified inquiry to the right advisor or coordinate a <Link href="/en/real-estate">property viewing</Link>.</p>
    <p><strong>Retail and dealerships.</strong> Answer <Link href="/en/inventory">stock questions</Link> from your own records or agree on a time for a <Link href="/en/auto-dealers">test drive</Link>.</p>
    <h2>Can you keep your WhatsApp number?</h2>
    <p>We review your account on the first call and discuss whether to connect your current number or use a new one. Avenza helps configure the official WhatsApp Business Platform. Read the <Link href="/en/blog/whatsapp-business-api">WhatsApp Business API guide</Link> before choosing a setup.</p>
    <p>Ask who controls the number, how your team accesses the conversation history, and what happens if the agent cannot answer. Decide which questions need a person from the start. A calendar or <Link href="/en/data-crm">CRM integration</Link> can give that person the details they need.</p>
    <h2>How does setup work in Ecuador?</h2>
    <ol><li>In a 30-minute call, Adrian reviews the questions customers ask, your hours, and which replies need approval.</li>
      <li>We configure answers from your catalog, prices and policies. You test the replies and decide when staff step in.</li>
      <li>Once approved, your team reviews actual conversations and can request adjustments. Compare inquiries during opening hours with those received after closing.</li></ol>
    <h2>Where is the service available and what does it cost?</h2>
    <p>We work with companies across Ecuador, including Quito, Guayaquil and Cuenca. We quote in US dollars. The introductory setup fee is US$149 for the first ten clients, then US$199. Optional adjustments cost US$39 a month. Meta usage is separate.</p>
    <p>The 30-day guarantee covers assistant setup. Compare the <Link href="/en/pricing">assistant and website plans</Link> or <Link href="/en/contact">bring your questions to Adrian</Link>.</p>
  </MarketGuide>;
}
