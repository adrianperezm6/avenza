import { addDays, dayStart, local } from "./metrics";
import { PAGE_SIZE, type Company, type Conversation, type Lang, type Message, type Outcome, type PanelSource, type Sender } from "./types";

/** Fictional clinic for the public demo. Conversations are generated, always up to the current hour. */
export const demoCompany = (lang: Lang): Company => ({
  id: "demo", name: lang === "en" ? "Example Clinic" : "Clínica Ejemplo", locale: lang, timezone: "America/Guayaquil",
  opens: "09:00", closes: "18:00", open_days: [1, 2, 3, 4, 5],
});

type Script = { outcome: Outcome | null; lines: [Sender, string][] };
const c = "contact", a = "agent", p = "person";
const SCRIPTS: Record<Lang, Script[]> = {
  es: [
    { outcome: "appointment", lines: [[c, "Hola, ¿tienen citas para limpieza dental esta semana?"], [a, "¡Hola! Sí, tenemos espacio el jueves a las 10:00 o el viernes a las 16:00. ¿Cuál te queda mejor?"], [c, "El jueves a las 10"], [a, "Listo, tu solicitud para el jueves a las 10:00 está registrada. Recepción te la confirma."], [c, "Gracias!"], [a, "¡Con gusto! Te esperamos."]] },
    { outcome: "lead", lines: [[c, "Buenas, ¿cuánto cuesta el blanqueamiento?"], [a, "¡Hola! El blanqueamiento cuesta $120 e incluye la valoración. ¿Quieres que te ayude a agendar?"], [c, "Lo pienso y te aviso"], [a, "Perfecto. Aquí estaré cuando quieras agendar."]] },
    { outcome: null, lines: [[c, "¿Hasta qué hora atienden hoy?"], [a, "Atendemos de lunes a viernes, de 9:00 a 18:00. ¿Te ayudo con una cita?"], [c, "No, solo eso. Gracias"], [a, "¡A la orden!"]] },
    { outcome: "appointment", lines: [[c, "Necesito cambiar mi cita del martes"], [a, "Claro. Le paso tu mensaje a recepción para que revise la agenda."], [p, "Hola, soy de recepción. ¿Te sirve el miércoles a las 11:00?"], [c, "Sí, perfecto"], [p, "Cambiada para el miércoles a las 11:00."]] },
    { outcome: "sale", lines: [[c, "Quiero pagar el paquete de tres sesiones"], [a, "¡Excelente! Te comunico con recepción para enviarte el enlace de pago."], [p, "Hola, te envío el enlace de pago por aquí."], [c, "Ya pagué"], [p, "Pago recibido. ¡Gracias!"]] },
    { outcome: null, lines: [[c, "¿Aceptan mi seguro?"], [a, "Depende de tu plan. Le paso tu pregunta a recepción para que lo confirme."], [c, "Ok, es el plan familiar"]] },
  ],
  en: [
    { outcome: "appointment", lines: [[c, "Hi, do you have any openings for a dental cleaning this week?"], [a, "Hi! Yes, we have Thursday at 10:00 or Friday at 4:00 PM. Which works better for you?"], [c, "Thursday at 10"], [a, "Your request for Thursday at 10:00 is in. The front desk will confirm it."], [c, "Thanks!"], [a, "You're welcome. See you then."]] },
    { outcome: "lead", lines: [[c, "Hello, how much is teeth whitening?"], [a, "Hi! Whitening is $120 and includes the evaluation. Would you like help booking?"], [c, "Let me think about it"], [a, "Of course. I'm here whenever you want to book."]] },
    { outcome: null, lines: [[c, "What time do you close today?"], [a, "We are open Monday to Friday, 9:00 to 6:00 PM. Can I help you book?"], [c, "No, that's all. Thanks"], [a, "Anytime!"]] },
    { outcome: "appointment", lines: [[c, "I need to move my Tuesday appointment"], [a, "Sure. I'm passing this to the front desk so they can check the calendar."], [p, "Hi, this is the front desk. Does Wednesday at 11:00 work?"], [c, "Yes, perfect"], [p, "Moved to Wednesday at 11:00."]] },
    { outcome: "sale", lines: [[c, "I want to pay for the three-session package"], [a, "Great! I'll connect you with the front desk so they can send the payment link."], [p, "Hi, here is the payment link."], [c, "Just paid"], [p, "Payment received. Thank you!"]] },
    { outcome: null, lines: [[c, "Do you take my insurance?"], [a, "It depends on your plan. I'm passing your question to the front desk to confirm."], [c, "Ok, it's the family plan"]] },
  ],
};
const WEIGHTS = [0.32, 0.55, 0.76, 0.87, 0.93, 1];
const NAMES = ["Ana Torres", "Luis Andrade", "María José Vera", "Carlos Mena", "Gabriela Ruiz", "Diego Salazar", "Paola Cedeño", "Andrés Molina", "Lucía Paredes", "Jorge Viteri", "Daniela Castro", "Mateo León", "Sofía Rivas", "Pedro Zambrano", "Camila Ortiz", "Elena Bravo"];
// Relative number of conversations that start in each hour of the day.
const HOURS = [1, 0, 0, 0, 0, 1, 2, 4, 6, 9, 10, 9, 7, 6, 7, 8, 8, 7, 8, 9, 9, 7, 4, 2];

function random(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Thread = { conversation: Conversation; messages: Message[] };

function dayThreads(day: string, company: Company, now: number): Thread[] {
  const roll = random(day);
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  const growth = 1 - (now - Date.parse(`${day}T00:00:00Z`)) / 86_400_000 / 400;
  const n = Math.round((weekday === 0 ? 4 : weekday === 6 ? 7 : 11) * growth + roll() * 5);
  const start = dayStart(day, company.timezone);
  const threads: Thread[] = [];
  for (let i = 0; i < n; i++) {
    let pick = roll() * HOURS.reduce((x, y) => x + y);
    const hour = HOURS.findIndex((w) => (pick -= w) < 0);
    let at = start + (hour * 60 + roll() * 60) * 60_000;
    const kind = roll();
    const script = SCRIPTS[company.locale][WEIGHTS.findIndex((w) => kind < w)];
    const id = `${day}-${i}`;
    const lines: Message[] = [];
    script.lines.forEach(([sender, body], k) => {
      if (k) at += sender === "agent" ? 6_000 + roll() * 20_000 : sender === "person" ? 180_000 + roll() * 900_000 : 40_000 + roll() * 200_000;
      lines.push({ id: `${id}-${k}`, sender, type: "text", body, sent_at: new Date(at).toISOString() });
    });
    // Older questions were eventually answered. Recent ones may still be waiting.
    if (script.lines.at(-1)![0] === "contact" && now - at > 4 * 86_400_000) {
      at += 1_800_000;
      lines.push({ id: `${id}-r`, sender: "person", type: "text", body: company.locale === "en" ? "Confirmed, we take that plan." : "Confirmado, sí atendemos ese plan.", sent_at: new Date(at).toISOString() });
    }
    const messages = lines.filter((m) => Date.parse(m.sent_at) <= now);
    if (!messages.length) continue;
    const last = messages.at(-1)!;
    const reply = messages.find((m) => m.sender !== "contact");
    const who = Math.floor(roll() * NAMES.length);
    threads.push({
      messages,
      conversation: {
        id, started_at: messages[0].sent_at, last_message_at: last.sent_at, last_message_text: last.body, last_message_type: "text", last_sender: last.sender,
        message_count: messages.length, first_response_seconds: reply ? Math.round((Date.parse(reply.sent_at) - Date.parse(messages[0].sent_at)) / 1000) : null,
        had_agent: messages.some((m) => m.sender === "agent"), had_person: messages.some((m) => m.sender === "person"),
        outcome: messages.length === lines.length ? script.outcome : null, contact: { name: NAMES[who], wa_id: `5930000000${String(who).padStart(2, "0")}` },
      },
    });
  }
  return threads;
}

export function demoSource(company: Company, now: number): PanelSource {
  const today = local(now, company.timezone).day;
  const threads = Array.from({ length: 181 }, (_, i) => dayThreads(addDays(today, -i), company, now)).flat()
    .sort((x, y) => y.conversation.last_message_at.localeCompare(x.conversation.last_message_at));
  return {
    stats: async (since) => threads.map((t) => t.conversation).filter((r) => r.started_at >= since),
    async list({ q, status, since, page }) {
      const text = q.trim().toLowerCase();
      const digits = q.replace(/\D/g, "");
      const rows = threads.map((t) => t.conversation).filter((r) =>
        (!since || r.started_at >= since)
        && (!text || r.contact.name!.toLowerCase().includes(text) || (digits && r.contact.wa_id.includes(digits)))
        && (!status || (status === "waiting" ? r.last_sender === "contact" : status === "agent" ? r.had_agent && !r.had_person : status === "person" ? r.had_person : r.outcome === status)));
      return { rows: rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total: rows.length };
    },
    conversation: async (id) => threads.find((t) => t.conversation.id === id) ?? null,
  };
}
