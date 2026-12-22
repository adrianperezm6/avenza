import type { Language } from "@/lib/search";

// Keyed by the source slug so editorial headlines can stay intact in both editions.
const headlines: Record<string, [string, string]> = {
  "agente-ia-vs-chatbot": ["Chatbot o agente de IA para WhatsApp", "WhatsApp Chatbot vs. AI Agent"],
  "api-whatsapp-business": ["¿Cuándo necesitas la API de WhatsApp Business?", "When Do You Need the WhatsApp Business API?"],
  "bloqueo-numero-whatsapp-ia": ["¿WhatsApp puede bloquear tu número por usar un bot?", "Can WhatsApp Ban Your Number for Using a Bot?"],
  "dapta-levanta-6-millones-agentes-ia": ["Dapta capta US$6 millones para agentes de IA", "Dapta Raises $6M for Multilingual AI Sales Agents"],
  "mistral-voxtral-3-agentes-de-voz": ["Voxtral 3 de Mistral para agentes de voz con IA", "Mistral Launches Voxtral 3 for AI Voice Agents"],
  "tractian-serie-d-130-millones": ["Tractian recauda US$130 millones para IA industrial", "Tractian Raises $130M for Factory AI"],
  "matria-alice-agentes-ia-salud": ["Matria y Alice llevan agentes de IA a hospitales", "Matria and Alice Bring AI Agents to Hospitals"],
  "crusoe-paraguay-itaipu-nube-ia": ["Crusoe elige Itaipú para su nube de IA en Paraguay", "Crusoe Picks Paraguay for an AI Cloud at Itaipú"],
  "inversion-startups-america-latina-q3-2026": ["Inversión en startups de América Latina en el 3T 2026", "Latin American Startup Funding Rises 26% in Q3 2026"],
  "revi-recauda-8-millones-reales-whatsapp-ia": ["Revi capta R$8,3 millones para ventas por WhatsApp", "Revi Raises R$8.3M for AI Sales on WhatsApp"],
  "itau-compra-neospace-modelos-ia": ["Itaú compra NeoSpace para crear modelos de IA", "Itaú Buys NeoSpace to Build Its Own AI Models"],
  "celes-levanta-5-millones-ia-abastecimiento-retail": ["Celes capta US$5 millones para reponer inventario con IA", "Celes Raises $5M for AI Retail Restocking"],
  "palomma-levanta-14-millones-agentes-ia-arriendo": ["Palomma recauda US$14 millones para IA en arriendos", "Palomma Raises $14M for AI Agents in Rentals"],
  "avra-levanta-6-millones-modelo-ia-credito-fraude": ["Avra recauda US$6 millones para IA en crédito y fraude", "Avra Raises $6M for Credit and Fraud AI"],
  "google-agente-gemini-companias-minis": ["Google amplía el acceso al agente Gemini para empresas", "Google Expands Gemini Agent Access for Businesses"],
};

const summaries: Record<string, [string, string]> = {
  "agente-ia-vs-chatbot": ["Compara un chatbot de menú con un agente de IA. Mira qué ocurre cuando un cliente pregunta por WhatsApp y necesita seguir la conversación.", "Compare menu-based chatbots with AI agents. See how each handles a WhatsApp question, a follow-up and the next step for a customer."],
  "api-whatsapp-business": ["Compara la app y la API de WhatsApp Business. Revisa qué cambia al automatizar respuestas y cuándo conviene conectar un agente de IA.", "Compare the WhatsApp Business app and API. See what changes when you automate replies and when to connect an AI assistant."],
  "bloqueo-numero-whatsapp-ia": ["Conoce los riesgos de automatizar WhatsApp con herramientas no oficiales y qué revisar sobre la API de Meta, los permisos y el envío de mensajes.", "Learn how unofficial WhatsApp bots can put a business number at risk and what to check about the official API, permission and messaging practices."],
  "google-agente-gemini-companias-minis": ["Conoce las tareas que el agente Gemini puede realizar en Gmail, Chat y Docs, y cómo cambian las opciones para los administradores de empresas.", "See what Google’s Gemini agent can do across Gmail, Chat and Docs and which model choices are available to business administrators."],
};
export function articleSearch(slug: string, lang: Language, headline: string, summary: string) {
  const i = lang === "es" ? 0 : 1;
  return { title: headlines[slug]?.[i] ?? headline, description: summaries[slug]?.[i] ?? summary };
}
