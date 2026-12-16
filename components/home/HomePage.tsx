import { HomeMobilePad } from "@/components/home/HomeMobilePad";
import { TelliHome } from "@/components/home/TelliHome";

export function HomePage({ faqs }: { faqs: { q: string; a: string }[] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {/* Hide the closed chat launcher on first paint (<=799px, see globals.css) until HomeMobilePad's hero observer decides. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-launcher-init','hide')" }} />
      <HomeMobilePad />
      <TelliHome faqs={faqs} />
    </>
  );
}
