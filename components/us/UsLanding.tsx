import Image from "next/image";
import { SALES_WHATSAPP as WA, SALES_PHONE as PHONE, CONTACT_EMAIL as EMAIL } from "@/lib/sales";
import Link from "next/link";
import { CalendlyLink, pillDark } from "@/components/Buttons";

/**
 * /en/us landing page. Copy is verbatim from us-landing-draft.md (approved by Adrian Dec 6, 2026).
 * Do not reuse copy from /en or /en/miami. WhatsApp is the 954 line only; no SMS.
 */

const pillOutline =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#1F1E1C] bg-white px-6 py-3.5 text-[15px] font-medium text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";

const steps = [
  { title: "A 30-minute call", text: "We look at how your customers reach you today on WhatsApp and email, and where conversations go unanswered: at night, on weekends, or while you are with a customer." },
  { title: "You share how you work", text: "You tell us your hours, services, prices and frequent questions, what you ask to qualify a customer, and when a person on your team should step in. The 48-hour clock starts when we receive this information." },
  { title: "The agent goes live", text: "We set up your Meta AI agent on your company's WhatsApp Business and email, test it, and turn it on. It answers in your voice, keeps one history per customer, and hands the conversation to someone on your team when needed." },
];

const verticals = [
  { title: "Clinics and chiropractic offices.", text: "Answers questions about services and hours, asks the questions your front desk would ask, and books appointments on your calendar." },
  { title: "Home services (HVAC, plumbing, and similar trades).", text: "Replies to inquiries after hours, collects the details you need for a quote or a visit, and books the appointment." },
  { title: "Auto shops and dealers.", text: "Answers questions about services, available vehicles, hours and next steps, using the information you provide, and books a visit or a test drive." },
  { title: "Real estate.", text: "Qualifies a lead by area, property type and budget range, in English, and in Spanish if you need it, and books a showing." },
  { title: "Local retail.", text: "Answers questions about stock, sizes, hours and pickup or delivery, and follows up when a customer is ready to buy." },
];

const cards = [
  {
    title: "Meta agent ready in 48 hours",
    price: "$149 one-time (then $199)",
    highlighted: true,
    bullets: [
      "We set up Meta's AI agent on your company's WhatsApp Business and email.",
      "We load your catalog, prices and FAQs.",
      "We set when the agent hands the chat to someone on your team.",
    ],
  },
  {
    title: "Monthly adjustments (optional)",
    price: "$39/month",
    highlighted: false,
    bullets: ["We review your conversations every month and fix answers.", "No minimum term."],
  },
  {
    title: "Website + Agent",
    price: "$399 + $49/month",
    highlighted: false,
    bullets: [
      "A website for your company, new or a redesign of the one you have.",
      "Your Meta agent set up and live on your WhatsApp and email.",
      "Includes monthly adjustments.",
    ],
  },
];

const finePrint = [
  "The 48 hours start when we receive your information, not when you book the call.",
  "Setup is $149 for the first 10 clients, then $199.",
  "Monthly adjustments are optional at $39/month, with no minimum term.",
  "Website + Agent is $399 + $49/month and includes monthly adjustments.",
  "The 30-day guarantee refunds the agent setup only.",
  "You pay Meta usage directly to Meta.",
  "Prices are in USD, shown as $.",
];

export const faqs = [
  { q: "What does Avenza's Meta AI agent do?", a: "Avenza sets up a Meta AI agent that answers your customers on WhatsApp and email, around the clock, in English, and in Spanish if you need it. It replies using your business information, qualifies the inquiry, can book a visit or appointment, and hands the conversation to a person on your team when needed." },
  { q: "How much does Avenza's Meta AI agent cost?", a: "Setup is $149 for Avenza's first 10 clients, then $199. Monthly adjustments are optional at $39/month, with no minimum term. A Website + Agent bundle is $399 + $49/month and includes monthly adjustments. You pay Meta directly for messaging. Prices are in USD." },
  { q: "How long does it take to get the agent ready?", a: "Avenza's Meta AI agent is ready in 48 hours from when Avenza receives your information — your hours, services, prices, frequent questions, and when a person should step in. The 48 hours do not start at the 30-minute call." },
  { q: "Which channels does the agent work on?", a: "WhatsApp and email, from one place, in English, and in Spanish if you need it. The agent keeps one history per customer across both channels, so a customer does not have to repeat themselves. If you need the official WhatsApp Business API, Avenza can help you connect it. Your current WhatsApp and email are enough to get started." },
  { q: "What if the agent isn't answering well?", a: "If the agent isn't answering well within 30 days, Avenza refunds the agent setup fee. On the Website + Agent bundle, that guarantee covers the agent setup only, not the website. If the agent does not know how to answer something, it hands the conversation to someone on your team with the full history." },
  { q: "Does the agent replace my team?", a: "No. The agent handles replies, qualification and follow-up at any hour. Your team focuses on serving and closing customers, and on the conversations that need a person. You decide when the agent should hand the chat over." },
  { q: "Who pays for Meta messaging?", a: "You pay Meta usage directly to Meta. Avenza's prices cover setup of the agent, optional monthly adjustments, and the Website + Agent bundle if you choose it." },
];

const wrap = "mx-auto max-w-[1280px] px-5 md:px-8";
const h2 = "h-section text-[1.9rem] leading-[1.12] md:text-5xl md:leading-[1.08]";
const body = "text-[16px] leading-relaxed text-[#4F5359] md:text-lg";

function Book({ className = pillDark }: { className?: string }) {
  return <CalendlyLink className={className}>Book a 30-minute call</CalendlyLink>;
}

function Whatsapp({ className = pillOutline }: { className?: string }) {
  return (
    <a href={WA} target="_blank" rel="noopener noreferrer" className={className}>
      Message Adrian on WhatsApp
    </a>
  );
}

export function UsLanding() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <header data-cta-location="nav" className="sticky top-0 z-50 border-b border-[#E4E6E9] bg-white/95 backdrop-blur-xl">
        <div className={`${wrap} flex h-[60px] items-center justify-between gap-3`}>
          <Link href="/en/us" aria-label="Avenza" className="flex shrink-0 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Avenza" width={1400} height={512} className="h-8 w-auto" />
          </Link>
          <Book className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-[#3A4FD1] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#3245AC] active:scale-[.97] sm:px-5" />
        </div>
      </header>

      <main className="flex-1 bg-white text-[#1F1E1C]">
        {/* 2. Hero */}
        <section data-cta-location="hero" className="px-5 pb-14 pt-12 md:px-8 md:pb-24 md:pt-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="max-w-4xl">
              <p className="inline-flex rounded-full border border-[#E4E6E9] bg-[#F5F6F7] px-4 py-1.5 text-[13px] font-medium text-[#1F1E1C] md:text-sm">
                Your Meta AI agent, ready in 48 hours · from $149
              </p>
              <h1 className="h-display mt-6 text-[2.6rem] leading-[1.05] md:text-7xl md:leading-[1.04]">Your customers get an answer, day and night</h1>
              <p className={`mt-6 max-w-3xl ${body} md:text-xl`}>
                Avenza sets up your Meta AI agent, ready in 48 hours from when we receive your information. It answers WhatsApp and email around the clock, in English, and in Spanish if you need it. Setup is $149 for the first 10 clients, then $199.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Book />
                <Whatsapp />
              </div>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#4F5359]">
                Adrian Perez, founder of Avenza, answers WhatsApp at {PHONE}. You can also email{" "}
                <a className="underline underline-offset-4 hover:text-[#1F1E1C]" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            </div>
          </div>
        </section>

        {/* 3. The problem */}
        <section id="problem" className="bg-[#F5F6F7] px-5 py-14 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl space-y-5">
            <p className="h-section text-[1.7rem] leading-[1.2] md:text-4xl md:leading-[1.2]">
              When a customer reaches out at night or on a weekend and nobody answers until morning, they often book somewhere else.
            </p>
            <p className={body}>
              That is true for a dental or chiropractic clinic when a patient writes after hours about an appointment, for an HVAC or plumbing company when a quote request comes in at the end of the day, for an auto shop or dealer when someone asks about a car in the evening, for a real-estate agent when a buyer writes about a listing at 9 PM, and for a local shop when questions about stock or hours arrive after closing.
            </p>
            <p className={body}>The people who do not hear back tend to talk to whoever answers first.</p>
          </div>
        </section>

        {/* 4. How it works */}
        <section id="how-it-works" className="px-5 py-14 md:px-8 md:py-24">
          <div className={wrap}>
            <div className="max-w-3xl">
              <h2 className={h2}>How it works</h2>
              <p className={`mt-4 ${body}`}>Three steps. The agent is ready in 48 hours from when we receive your information — not from the moment you book the call.</p>
            </div>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-[28px] border border-[#E4E6E9] bg-white p-6 md:p-8">
                  <p className="text-sm font-medium text-[#3A4FD1]">{i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4F5359]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. What the agent does */}
        <section id="what-it-does" className="bg-[#F5F6F7] px-5 py-14 md:px-8 md:py-24">
          <div className={wrap}>
            <div className="max-w-3xl">
              <h2 className={h2}>What the agent does</h2>
              <p className={`mt-4 ${body}`}>
                The agent answers your customers on WhatsApp and email, around the clock, in English, and in Spanish if you need it. It uses the information you give us — services, hours, prices, and the way you already talk to customers. When a person is needed, it hands over the conversation with the full history, so nobody has to repeat themselves.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {verticals.map((v) => (
                <article key={v.title} className="rounded-[28px] border border-[#E4E6E9] bg-white p-6 md:p-8">
                  <p className="text-[16px] leading-relaxed text-[#4F5359]">
                    <strong className="font-semibold text-[#1F1E1C]">{v.title}</strong> {v.text}
                  </p>
                </article>
              ))}
            </div>
            <p className={`mt-8 max-w-3xl ${body}`}>The agent does not replace your team. It handles the replies, the qualifying, and the follow-up, and calls you in when a person should take over.</p>
          </div>
        </section>

        {/* 6. Pricing */}
        <section id="pricing" data-cta-location="pricing" className="scroll-mt-16 px-5 py-14 md:px-8 md:py-24">
          <div className={wrap}>
            <div className="mx-auto max-w-3xl text-left md:text-center">
              <p className="text-sm font-medium tracking-wide">Pricing</p>
              <h2 className={`${h2} mt-3`}>Your Meta agent, ready in 48 hours</h2>
              <p className={`mt-4 ${body}`}>Ready in 48 hours from when we receive your information. Clear pricing in USD, no long-term contract. You pay Meta directly for messaging.</p>
              <p className="mt-4 text-[16px] font-medium leading-relaxed md:text-lg">Launch price: $149 for our first 10 clients. Then $199.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {cards.map((c) => (
                <article
                  key={c.title}
                  className={`flex flex-col rounded-[28px] border p-6 md:p-8 ${c.highlighted ? "border-2 border-[#3A4FD1] bg-[#F4F7FF]" : "border-[#E4E6E9] bg-white"}`}
                >
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{c.title}</h3>
                  <p className="mt-2 text-lg font-medium md:text-xl">{c.price}</p>
                  <ul className="mt-5 flex flex-1 flex-col gap-3">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-[#4F5359]">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F1E1C]" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className={`mx-auto mt-8 max-w-3xl text-center ${body}`}>The $149 / $199 price is the agent only. Website + Agent is a separate offer. The $49/month on that bundle includes monthly adjustments.</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Book />
              <Whatsapp />
            </div>
          </div>
        </section>

        {/* 7. Guarantee and fine print */}
        <section id="guarantee" className="bg-[#F5F6F7] px-5 py-14 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className={h2}>Guarantee and fine print</h2>
            <p className="mt-5 text-[17px] leading-relaxed md:text-xl">
              <strong className="font-semibold">Guarantee:</strong> If the agent isn&apos;t answering well within 30 days, we refund the agent setup fee. On Website + Agent, the guarantee covers the agent setup, not the website.
            </p>
            <p className="mt-8 font-semibold">Fine print:</p>
            <ul className="mt-3 space-y-2">
              {finePrint.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-[#4F5359] md:text-base">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F1E1C]" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="px-5 py-14 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className={h2}>FAQ</h2>
            <div className="mt-8 divide-y divide-[#E4E6E9] border-y border-[#E4E6E9]">
              {faqs.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium md:text-xl [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span aria-hidden className="text-2xl leading-none text-[#4F5359] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-[15px] leading-relaxed text-[#4F5359] md:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Founder note */}
        <section id="founder" data-cta-location="founder" className="bg-[#F5F6F7] px-5 py-14 md:px-8 md:py-24">
          <div className={`${wrap} flex flex-col gap-8 md:flex-row md:items-center md:gap-12`}>
            <div className="w-full max-w-[200px] shrink-0">
              <Image
                src="/img/adrian-perez-1152.webp"
                alt="Adrian Perez, founder of Avenza"
                width={1152}
                height={1728}
                quality={90}
                sizes="(min-width:768px) 220px, 200px"
                className="aspect-[2/3] w-full rounded-[24px] object-cover md:w-[220px]"
              />
            </div>
            <div className="max-w-2xl">
              <p className="text-[17px] leading-relaxed md:text-xl">
                I&apos;m Adrian Perez, founder of Avenza. In more than 6 years working in AI and SaaS, I kept seeing the same thing: good companies losing customers simply because a message went unanswered. So I work directly with each company to set up its Meta AI agent, and if you write to +1 954 536 2491 on WhatsApp, I&apos;ll answer myself.
              </p>
              <p className="mt-6 font-semibold">Adrian Perez, founder</p>
            </div>
          </div>
        </section>

        {/* 10. Final CTA */}
        <section id="book" data-cta-location="final-cta" className="px-5 py-16 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className={h2}>Book a 30-minute call</h2>
            <p className={`mt-5 ${body}`}>
              Your Meta AI agent, ready in 48 hours from when we receive your information. It answers WhatsApp and email in English, and in Spanish if you need it. Agent setup from $149, with a 30-day guarantee. Adrian Perez, founder of Avenza, will reply.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Book />
              <Whatsapp />
            </div>
          </div>
        </section>
      </main>

      <footer data-cta-location="footer" data-surface="dark" className="border-t border-white/10 bg-[#1F1E1C] text-white">
        <div className={`${wrap} grid gap-10 pb-10 pt-14 md:grid-cols-[1.4fr_1fr]`}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-white.svg" alt="Avenza" width={1400} height={512} className="h-9 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">Agents and automation for companies: customer conversations on WhatsApp and email from one place.</p>
          </div>
          <div className="text-[15px]">
            <ul className="space-y-1 text-white/70">
              <li>Headquartered in New York City</li>
              <li>
                <a className="inline-flex min-h-11 items-center hover:text-white [overflow-wrap:anywhere]" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                {" · "}
                <a className="inline-flex min-h-11 items-center hover:text-white" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={`${wrap} border-t border-white/10 py-6 text-xs text-white/70`}>
          <p className="mb-3 flex flex-wrap gap-5">
            <Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href="/estados-unidos" hrefLang="es-US" lang="es">Español</Link>
            <Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href="/en/privacy">Privacy policy</Link>
            <Link className="inline-flex min-h-11 items-center py-3 hover:text-white" href="/en/data-deletion">Data deletion</Link>
          </p>
          <p>Avenza is a brand of Digital Drive Solutions LLC. © 2026 Digital Drive Solutions LLC.</p>
        </div>
      </footer>
    </>
  );
}
