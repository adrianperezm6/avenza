import { pageMetadata, type Language } from "./search";
import { toEn } from "./i18n/routes";

type Landing = { path: string; es: [string, string]; en: [string, string] };
export const landings = {
  miami: {
    path: "/miami/agente-ia-whatsapp",
    es: ["Diseño web y agente de IA para WhatsApp en Miami", "Atiende a tus clientes en español e inglés en Miami y el sur de Florida. Compara diseño web bilingüe y automatización de WhatsApp y correo."],
    en: ["Miami Website Design and WhatsApp AI Agents", "Reach customers in English and Spanish across Miami and South Florida. Compare bilingual website design with WhatsApp and email automation."],
  },
  ecuador: {
    path: "/ecuador/agente-ia-whatsapp",
    es: ["Agente de IA para WhatsApp en Ecuador", "Compara un chatbot y un agente de IA para tu negocio en Ecuador. Revisa cómo conectar tu número, atender por correo y agendar visitas desde WhatsApp."],
    en: ["WhatsApp AI Agents for Businesses in Ecuador", "Compare chatbots and AI agents in Ecuador. See how to connect WhatsApp Business, answer email, qualify leads and schedule visits in Quito, Guayaquil and Cuenca."],
  },
  clinics: {
    path: "/clinicas",
    es: ["Asistente de WhatsApp para clínicas en Ecuador", "Recibe solicitudes de cita fuera de horario y deja la confirmación en manos de recepción. Revisa requisitos, precio por sede y una demo de 27 segundos."],
    en: ["WhatsApp Setup for Clinics in Ecuador", "See how a clinic in Ecuador can receive appointment requests after hours. Review account eligibility, the setup fee per location and a 27-second demo."],
  },
  usa: {
    path: "/estados-unidos",
    es: ["IA para WhatsApp y correo en Estados Unidos", "Atiende consultas en inglés y español para tu negocio en Estados Unidos. Consulta la configuración de WhatsApp, el precio en dólares y la garantía."],
    en: ["WhatsApp AI for US Small Businesses", "Answer leads in English and Spanish across WhatsApp and email. Review US pricing, the 48-hour setup process and the 30-day guarantee for agent setup."],
  },
  privacy: {
    path: "/privacidad",
    es: ["Política de privacidad y datos de WhatsApp", "Conoce qué datos trata Avenza a través de WhatsApp Business, quién presta el servicio y cómo solicitar acceso, corrección o eliminación."],
    en: ["Privacy Policy for WhatsApp Business Data", "Learn how Avenza processes WhatsApp Business data, which providers support the service and how to request access, correction or deletion."],
  },
  deletion: {
    path: "/eliminacion-datos",
    es: ["Cómo solicitar la eliminación de tus datos", "Encuentra el correo y el número de WhatsApp para pedir a Avenza la eliminación de tus datos personales, el mensaje que debes enviar y el plazo de respuesta."],
    en: ["How to Request Personal Data Deletion", "Find the email address, WhatsApp number, request wording and response time for asking Avenza to delete your personal data."],
  },
  archive: {
    path: "/blog/archivo",
    es: ["Archivo de noticias de IA y startups de Latinoamérica", "Explora el archivo de El Diario de Avenza. Lee noticias de inversión y automatización en América Latina y guías sobre WhatsApp Business."],
    en: ["AI and Latin American Startup News Archive", "Browse The Avenza Journal’s coverage of Latin American startup funding, AI agents, retail technology and practical guides to WhatsApp Business."],
  },
} satisfies Record<string, Landing>;
export type LandingKey = keyof typeof landings;
export function landingInfo(key: LandingKey, lang: Language) {
  const entry = landings[key];
  const [title, description] = entry[lang];
  const path = lang === "es" ? entry.path : toEn(entry.path);
  if (!path) throw Error("Missing paired landing page " + key);
  return { title, description, path, lang };
}
export function landingMetadata(key: LandingKey, lang: Language) {
  const { title, description } = landingInfo(key, lang);
  return pageMetadata(landings[key].path, lang, title + " | Avenza", description, key === "archive");
}
