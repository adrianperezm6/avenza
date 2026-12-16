import { HowItWorks } from "@/components/HowItWorks";
import { FinalCta } from "@/components/home/Sections";
import { es } from "@/lib/i18n/es";
import { OG_IMAGE } from "@/lib/site-metadata";
import { alternatesFor } from "@/lib/i18n/routes";

const description = "Así trabajamos: una llamada de 30 minutos, tu página web con chat incluido y tu agente de IA en WhatsApp y correo. Desde $149, con garantía de 30 días.";

export const metadata = {
  ...es.meta.comoFunciona,
  description,
  alternates: alternatesFor("/como-funciona", "es"),
  openGraph: { title: es.meta.comoFunciona.title, description, url: "https://avenza.io/como-funciona", type: "website", images: [OG_IMAGE] },
};

export default function ComoFuncionaPage() {
  return (
    <>
      <HowItWorks />
      <FinalCta />
    </>
  );
}
