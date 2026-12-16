import { Contact } from "@/components/Contact";
import { es } from "@/lib/i18n/es";
import { alternatesFor } from "@/lib/i18n/routes";

// Contact page: no market keywords (overrides the root layout list).
export const metadata = { ...es.meta.contacto, keywords: "Avenza,contacto,WhatsApp,correo,automatización,CRM", alternates: alternatesFor("/contacto", "es") };

export default function ContactoPage() {
  return <Contact />;
}
