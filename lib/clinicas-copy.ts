/**
 * Single source of truth for the /clinicas landing copy and links.
 * CMO owns every string here. Edit this file only; the page and CTAs read from it.
 * Source: CMO final copy relayed 2026-11-25 (used verbatim). Entries marked DERIVED
 * were not in the CMO copy and need CMO approval or replacement.
 */
import { CALENDLY, CONTACT_EMAIL } from "@/lib/data";

/** WhatsApp number the site already uses (ChatWidget, eliminacion-datos): +1 786-275-8118. */
export const WHATSAPP_NUMBER = "17862758118";
export const WHATSAPP_TEXT = "Hola, quiero información del agente para mi clínica (anuncio clínicas).";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
/** Live Avenza Calendly (the one the whole site uses; verified bookable page). */
export const CALENDLY_URL = CALENDLY;

export const clinicas = {
  meta: {
    title: "Agente de IA en WhatsApp para clínicas | Avenza",
    description:
      "Un agente de IA atiende a tus pacientes en WhatsApp y envía el enlace para agendar. Desde $149, con garantía de 30 días.",
  },
  hero: {
    h1: "Tu clínica responde en WhatsApp, también fuera de horario",
    sub: "Un agente de IA atiende a tus pacientes en WhatsApp, responde sus preguntas y envía el enlace para agendar. Desde $149, con garantía de 30 días.",
    ctaMain: "Escríbenos por WhatsApp",
    ctaBackup: "Agenda una llamada de 30 minutos",
  },
  benefits: [
    { title: "Respuesta fuera de horario.", body: "Cuando tu equipo no está, el agente responde las preguntas frecuentes y envía el enlace para agendar." },
    { title: "Citas y recordatorios.", body: "Las citas quedan en tu Google Calendar o CRM, y el paciente recibe un recordatorio antes de su cita." },
    { title: "Una persona cuando hace falta.", body: "Si el paciente necesita a alguien de tu equipo, el agente pasa la conversación a una persona y te avisa." },
    { title: "Tu número y tus datos.", body: "El número de WhatsApp y los datos de tus pacientes son de tu clínica." },
  ],
  howTitle: "Cómo funciona", // DERIVED section heading ("CÓMO FUNCIONA" in CMO copy)
  benefitsTitle: "Qué hace el agente", // DERIVED section heading ("BENEFITS" in CMO copy)
  faqTitle: "Preguntas frecuentes", // DERIVED section heading
  how: [
    { title: "Una llamada de 30 minutos para ver tu caso", body: "Vemos cómo atiende hoy tu clínica por WhatsApp y correo." },
    { title: "Construimos y probamos", body: "Configuramos el agente con tus servicios, horarios y preguntas frecuentes." },
    { title: "Cuando responde bien, lo activas.", body: "El agente atiende en tu WhatsApp y te avisa cuando necesita a una persona." },
  ],
  faq: [
    { q: "¿Cuánto cuesta?", a: "El agente de Meta cuesta $149 de configuración para los primeros 10 clientes (luego $199), con Ajustes mensuales opcionales por $39/mes. Web + Agente cuesta $399 + $49/mes, con Ajustes mensuales incluidos. El uso del agente lo pagas directo a Meta." },
    { q: "¿Para qué clínicas sirve?", a: "Clínicas dentales, de podología y de estética, y consultorios que reciben citas por WhatsApp." },
    { q: "¿Qué pasa si un paciente quiere hablar con alguien?", a: "El agente pasa la conversación a una persona de tu equipo." },
  ],
  closing: {
    title: "Hablemos de tu clínica",
    sub: "Escríbele a Adrian, fundador de Avenza. Desde $149, con garantía de 30 días.",
  },
  imageAlt: "Pacientes en la recepción de una clínica", // Confirmed against foto-recepcion-clinica.webp: two visitors at a clinic desk with a staff member in a white coat
  breadcrumb: "Clínicas", // DERIVED
};

export { CONTACT_EMAIL };
