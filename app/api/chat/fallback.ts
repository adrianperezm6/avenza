// Respuestas de respaldo (sin LLM) basadas en knowledge-base.md. ES/EN.
import { CALENDLY as CAL, CONTACT_EMAIL, whatsappLink } from '@/lib/sales';
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function isEnglish(t: string) {
  const s = ' ' + norm(t) + ' ';
  const en = (s.match(/ (the|what|how|who|do|does|you|your|price|cost|is|are|can|i|my|services|hello|hi) /g) || []).length;
  const es = (s.match(/ (el|la|que|como|quien|cuanto|tienen|ustedes|precio|es|son|puedo|mi|servicios|hola|de|y) /g) || []).length;
  return en > es;
}
const WA_DEFAULT = { es: whatsappLink("Hola, vengo de avenza.io"), en: whatsappLink("Hi, I'm coming from avenza.io") };
export function fallbackReply(messages: { role: string; content: string }[], opts: { wa?: { es: string; en: string } } = {}): string {
  const wa = opts.wa ?? WA_DEFAULT;
  const choiceEs = `¿Prefiere [Agendar llamada](${CAL}) o [Seguir por WhatsApp](${wa.es})?`;
  const choiceEn = `Would you like to [Book a call](${CAL}) or [Continue on WhatsApp](${wa.en})?`;
  const priceEs = 'La configuración del agente es US$149 para los primeros 10 clientes, luego US$199.\nAjustes mensuales opcionales: US$39/mes. Web + Agente: US$399 + US$49/mes. Reembolso de la configuración a 30 días.';
  const priceEn = 'Agent setup is US$149 for the first 10 clients, then US$199.\nOptional monthly adjustments: US$39/month. Website + Agent: US$399 + US$49/month. 30-day setup refund.';
  const raw = [...messages].reverse().find(m => m.role === 'user')?.content || '';
  const t = norm(raw); const en = isEnglish(raw);
  const r = (es: string, eng: string) => (en ? eng : es);
  if (/prueba|trial|gratis|free (month|trial|evaluation)|primer mes/.test(t))
    return r(`No hay primer mes gratis ni prueba gratis.\n${priceEs}\n${choiceEs}`, `There is no free first month or free trial.\n${priceEn}\n${choiceEn}`);
  if (/clinica|clinic\b|dental|dentist|odontolog|podolog/.test(t))
    return r('Configuramos el asistente para una sede por US$149 una sola vez. Recepción confirma las citas. Verificamos la compatibilidad con Meta antes de cobrar. El uso de Meta se paga aparte. [Ver demo para clínicas](https://avenza.io/clinicas)',
      'Setup for one clinic is US$149. Reception confirms appointments. We check eligibility before payment. Meta usage is separate. [Watch the clinic demo in Spanish](https://avenza.io/clinicas)');
  if (/precio|cuanto|cuesta|costo|tarifa|valor|price|cost|how much|pricing|fee/.test(t))
    return r(`${priceEs}\n${choiceEs}`, `${priceEn}\n${choiceEn}`);
  if (/fundador|founder|quien (esta detras|creo|dirige)|dueno|ceo|owner|who (runs|founded|is behind)/.test(t))
    return r(`Adrian Perez es el fundador de Avenza. Le apasiona ayudar a las compañías a crecer con innovación e IA. Puede hablar 30 minutos con él: [Agendar llamada](${CAL})`, `Adrian Perez is Avenza's Founder, passionate about helping companies grow through innovation and AI. Book 30 minutes with him: [Book a call](${CAL})`);
  if (/inventario|stock|inventory|reponer/.test(t))
    return r(`Sí. Nuestro agente de Operaciones mantiene el inventario casi en tiempo real, avisa cuando el stock baja del umbral, sincroniza su catálogo y reporta rotación. ¿Lo revisamos en una llamada de 30 min? [Agendar llamada](${CAL})`,
      `Yes. Our Operations agent keeps inventory updated in near real time, alerts you when stock drops below threshold, syncs your catalog and reports turnover. Want to see it on a 30-min call? [Book a call](${CAL})`);
  if (/whatsapp|sms|correo|email|canal|channel/.test(t))
    return r('Sí, nuestros agentes atienden por WhatsApp y correo, en Ecuador y en Estados Unidos. Responden en minutos, a cualquier hora, agendan citas y pasan la conversación a una persona cuando hace falta. No ofrecemos SMS.',
      'Yes. Our agents handle WhatsApp and email, in Ecuador and in the US. They reply in minutes, any time, book appointments and hand off to a person when needed. We do not offer SMS.');
  if (/lead|prospect|cliente(s)? nuevo/.test(t))
    return r('Captamos leads desde web, anuncios, WhatsApp y correo, los calificamos por presupuesto, urgencia e interés y entregamos los calientes a su CRM o a su equipo.',
      'We capture leads from web, ads, WhatsApp and email, qualify them by budget, urgency and interest, and hand hot leads to your CRM or team.');
  if (/crm|base de datos|database|datos|data/.test(t))
    return r('Limpiamos y deduplicamos su CRM, actualizamos campos desde las conversaciones, organizamos el pipeline y sincronizamos WhatsApp y correo con su CRM.',
      'We clean and dedupe your CRM, update fields from conversations, organize your pipeline and sync WhatsApp and email with your CRM.');
  if (/como funciona|proceso|empez|how (does it|do you) work|get started|process/.test(t))
    return r(`1) Llamada de 30 min, 2) construimos el agente con su tono, 3) trabaja en WhatsApp y correo, conectado a su calendario y CRM, 4) medimos y mejoramos. La configuración es US$149 para los primeros 10 clientes, luego US$199. [Agendar llamada](${CAL})`,
      `1) 30-min call, 2) we build the agent in your voice, 3) it works on WhatsApp and email, connected to your calendar and CRM, 4) we measure and improve. Setup is US$149 for the first 10 clients, then US$199. [Book a call](${CAL})`);
  if (/servicio|ofrecen|hacen|service|offer|what do you do|agente/.test(t))
    return r('Creamos agentes de IA para su compañía: Ventas (califica y agenda), Soporte (dudas y pedidos), Operaciones (inventario y agenda), Talento (candidatos y entrevistas) y planes Enterprise a medida. También generación de leads, gestión de inventario y bases de datos/CRM. ¿Qué le gustaría resolver primero?',
      'We build AI agents for your business: Sales (qualify and book), Support (questions and orders), Operations (inventory and scheduling), Talent (candidates and interviews) and custom Enterprise plans. Also lead generation, inventory management and database/CRM ops. What interests you?');
  if (/donde|ubica|sede|where|located|office/.test(t))
    return r('Trabajamos con compañías en Ecuador y Estados Unidos.', 'We work with companies in Ecuador and the US.');
  if (/agend|llamada|cita|reunion|book|call|meeting|demo/.test(t))
    return r(`¡Con gusto! [Agendar llamada](${CAL})`, `Happy to! [Book a call](${CAL})`);
  return r(`Eso prefiero confirmarlo con Adrian. Puede [agendar 30 minutos con él](${CAL}) o escribir a ${CONTACT_EMAIL}. La configuración del agente es US$149 para los primeros 10 clientes, luego US$199.`,
    `I'd rather confirm that with Adrian. You can [book 30 minutes with him](${CAL}) or email ${CONTACT_EMAIL}. Agent setup is US$149 for the first 10 clients, then US$199.`);
}
