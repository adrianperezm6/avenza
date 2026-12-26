import type { Lang } from "./types";

const es = {
  title: "Panel de Avenza",
  nav: { overview: "Resumen", conversations: "Conversaciones", signOut: "Salir", language: "English", company: "Empresa", change: "Cambiar" },
  demo: "Datos de ejemplo. Esta clínica y sus conversaciones son ficticias.",
  range: (n: number) => `${n} días`,
  previous: (n: number, value: string) => `${n} días anteriores: ${value}`,
  tiles: {
    total: "Conversaciones",
    response: "Primera respuesta",
    responseNote: "La mitad de tus clientes espera menos que esto.",
    agentShare: "Atendidas solo por el agente",
    agentShareNote: "Sin que tu equipo tuviera que entrar.",
    afterHours: "Fuera de horario",
    afterHoursNote: (pct: string) => `${pct} del total llegó con tu negocio cerrado.`,
    waiting: "Esperan respuesta",
    waitingNote: "El último mensaje es del cliente.",
    waitingLink: "Ver conversaciones",
    results: "Citas y ventas",
    resultsNote: (a: number, s: number) => `${a} ${a === 1 ? "cita" : "citas"} y ${s} ${s === 1 ? "venta" : "ventas"}, según lo que marcas en cada conversación.`,
  },
  charts: {
    volume: "Conversaciones por día", volumeWeek: "Conversaciones por semana",
    hours: "A qué hora te escriben", hoursNote: "Hora en que empezó cada conversación.",
    agent: "Solo el agente", person: "Con tu equipo", unanswered: "Sin respuesta",
    table: "Ver como tabla", date: "Fecha", hour: "Hora", total: "Total",
  },
  waitingTitle: "Esperan respuesta", waitingEmpty: "Todas las conversaciones de este período tienen respuesta.",
  list: {
    search: "Buscar por nombre o teléfono", status: "Estado", all: "Todas", range: "Período", allTime: "Todo", apply: "Filtrar", clear: "Quitar filtros",
    count: (n: number) => (n === 1 ? "1 conversación" : `${n.toLocaleString("es-EC")} conversaciones`),
    none: "Ninguna conversación coincide con estos filtros.",
    empty: "Aún no hay conversaciones. Aparecerán aquí cuando un cliente te escriba por WhatsApp.",
    pick: "Elige una conversación para leerla.", missing: "No encontramos esta conversación.",
    previous: "Anterior", next: "Siguiente", pages: "Páginas", back: "Volver a la lista", you: "Tú",
  },
  status: { waiting: "Espera respuesta", agent: "Solo el agente", person: "Con tu equipo", appointment: "Cita", sale: "Venta", lead: "Interesado" },
  outcome: { label: "Resultado", unset: "Sin marcar", appointment: "Cita", sale: "Venta", lead: "Interesado", none: "Sin resultado", failed: "No se guardó. Intenta de nuevo.", demo: "En la demo no se guardan cambios." },
  sender: { contact: "Cliente", agent: "Agente", person: "Tu equipo" },
  media: { image: "Imagen", audio: "Audio", video: "Video", document: "Documento", sticker: "Sticker", location: "Ubicación", contacts: "Contacto", other: "Mensaje no compatible" } as Record<string, string>,
  login: {
    title: "Entra a tu panel", intro: "Te enviaremos un código a tu correo.", email: "Correo", send: "Enviar código",
    sent: (email: string) => `Si ${email} tiene acceso, recibirás un código en unos minutos.`, code: "Código", enter: "Entrar", other: "Usar otro correo",
    badCode: "El código no es correcto o ya venció. Pide uno nuevo.", failed: "No pudimos enviar el código. Espera un minuto e intenta de nuevo.",
    off: "El panel aún no está disponible.", demo: "Ver la demo",
  },
  noCompany: "Tu cuenta aún no tiene una empresa asignada. Escríbenos y lo resolvemos.",
  error: "No pudimos cargar tus datos.", retry: "Intentar de nuevo",
};

const en: typeof es = {
  title: "Avenza dashboard",
  nav: { overview: "Overview", conversations: "Conversations", signOut: "Sign out", language: "Español", company: "Company", change: "Switch" },
  demo: "Sample data. This clinic and its conversations are fictional.",
  range: (n) => `${n} days`,
  previous: (n, value) => `Previous ${n} days: ${value}`,
  tiles: {
    total: "Conversations",
    response: "First reply",
    responseNote: "Half of your customers wait less than this.",
    agentShare: "Handled by the agent alone",
    agentShareNote: "Your team did not have to step in.",
    afterHours: "After hours",
    afterHoursNote: (pct) => `${pct} of the total arrived while you were closed.`,
    waiting: "Waiting for a reply",
    waitingNote: "The last message is from the customer.",
    waitingLink: "See conversations",
    results: "Appointments and sales",
    resultsNote: (a, s) => `${a} ${a === 1 ? "appointment" : "appointments"} and ${s} ${s === 1 ? "sale" : "sales"}, from the results you mark in each conversation.`,
  },
  charts: {
    volume: "Conversations per day", volumeWeek: "Conversations per week",
    hours: "When customers write", hoursNote: "The hour each conversation started.",
    agent: "Agent alone", person: "With your team", unanswered: "No reply",
    table: "View as table", date: "Date", hour: "Hour", total: "Total",
  },
  waitingTitle: "Waiting for a reply", waitingEmpty: "Every conversation in this period has a reply.",
  list: {
    search: "Search by name or phone", status: "Status", all: "All", range: "Period", allTime: "All time", apply: "Filter", clear: "Clear filters",
    count: (n) => (n === 1 ? "1 conversation" : `${n.toLocaleString("en-US")} conversations`),
    none: "No conversations match these filters.",
    empty: "No conversations yet. They will appear here when a customer writes to you on WhatsApp.",
    pick: "Choose a conversation to read it.", missing: "We could not find this conversation.",
    previous: "Previous", next: "Next", pages: "Pages", back: "Back to the list", you: "You",
  },
  status: { waiting: "Waiting for a reply", agent: "Agent alone", person: "With your team", appointment: "Appointment", sale: "Sale", lead: "Interested" },
  outcome: { label: "Result", unset: "Not marked", appointment: "Appointment", sale: "Sale", lead: "Interested", none: "No result", failed: "Not saved. Try again.", demo: "Changes are not saved in the demo." },
  sender: { contact: "Customer", agent: "Agent", person: "Your team" },
  media: { image: "Image", audio: "Audio", video: "Video", document: "Document", sticker: "Sticker", location: "Location", contacts: "Contact", other: "Unsupported message" },
  login: {
    title: "Sign in to your dashboard", intro: "We will email you a code.", email: "Email", send: "Send code",
    sent: (email) => `If ${email} has access, a code will arrive in a few minutes.`, code: "Code", enter: "Sign in", other: "Use another email",
    badCode: "The code is wrong or has expired. Request a new one.", failed: "We could not send the code. Wait a minute and try again.",
    off: "The dashboard is not available yet.", demo: "See the demo",
  },
  noCompany: "Your account does not have a company yet. Write to us and we will fix it.",
  error: "We could not load your data.", retry: "Try again",
};

export const COPY = { es, en };
export type Copy = typeof es;
export const localeOf = (lang: Lang) => (lang === "en" ? "en-US" : "es-EC");

export function duration(seconds: number | null) {
  if (seconds === null) return "–";
  if (seconds < 60) return `${Math.round(seconds)} s`;
  const m = Math.round(seconds / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
}

export const percent = (share: number | null) => (share === null ? "–" : `${Math.round(share * 100)}%`);

/** Meta sends digits only. Other values (usernames, business-scoped IDs) are not phone numbers. */
export const phone = (waId: string) => (/^\d+$/.test(waId) ? `+${waId}` : "");
export const contactName = (c: { name: string | null; wa_id: string }) => c.name || phone(c.wa_id) || "WhatsApp";
