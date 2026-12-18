// All public sales links go to Adrian. Privacy requests keep their dedicated channel.
export const SALES_PHONE = "+1 954 536 2491";
export const SALES_WHATSAPP = `https://wa.me/${SALES_PHONE.replace(/\D/g, "")}`;
export function whatsappLink(message: string) {
  return `${SALES_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_EMAIL = "sales@easyconnectai.net";
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "";
export const CONTACT_EMAIL = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : DEFAULT_EMAIL;

function publicUrl(raw?: string, domain?: string) {
  if (!raw?.trim()) return null;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (domain && url.hostname !== domain && !url.hostname.endsWith(`.${domain}`)) return null;
    return url.href;
  } catch {
    return null;
  }
}

export const DEFAULT_CALENDLY = "https://calendly.com/avenzawork";
export const CALENDLY = publicUrl(process.env.NEXT_PUBLIC_CALENDLY_URL, "calendly.com") ?? DEFAULT_CALENDLY;
const eventUrl = publicUrl(process.env.NEXT_PUBLIC_CLINIC_DEMO_URL, "calendly.com");
// A generic scheduling profile cannot guarantee a 10-minute clinic event.
export const CLINIC_DEMO =
  eventUrl && new URL(eventUrl).pathname.split("/").filter(Boolean).length >= 2 ? eventUrl : null;
export const CLINIC_CHECKOUT = publicUrl(process.env.NEXT_PUBLIC_CLINIC_CHECKOUT_URL);
export const CLINIC_DEMO_REQUEST = whatsappLink(
  "Hola, Adrian. Quisiera coordinar una demo de 10 minutos para mi clínica. ¿Qué horarios tienes?"
);
export const CLINIC_INVOICE = whatsappLink(
  "Hola, Adrian. Quiero confirmar si mi clínica puede activar el asistente en WhatsApp Business y solicitar la factura de US$149 por la configuración."
);
