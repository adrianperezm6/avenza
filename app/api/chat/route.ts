import { CALENDLY as CAL, CONTACT_EMAIL, DEFAULT_CALENDLY, DEFAULT_EMAIL, SALES_PHONE, SALES_WHATSAPP, whatsappLink } from '@/lib/sales';
import { generateText } from 'ai';
import { createAnthropic } from '@ai-sdk/anthropic';

import { fallbackReply } from './fallback';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

function aiModel() {
  if (process.env.ANTHROPIC_API_KEY) {
    const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY, headers: process.env.ANTHROPIC_WORKSPACE_ID ? { 'anthropic-workspace-id': process.env.ANTHROPIC_WORKSPACE_ID } : undefined });
    return anthropic('claude-haiku-4-5');
  }
  return process.env.CHAT_MODEL || 'anthropic/claude-haiku-4.5'; // AI Gateway
}
export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const { messages = [], variant } = await request.json();
    const us = variant === 'us';
    const waEs = us ? SALES_WHATSAPP : whatsappLink("Hola, vengo de avenza.io");
    const waEn = us ? SALES_WHATSAPP : whatsappLink("Hi, I'm coming from avenza.io");
    const msgs = (messages as { role: 'user' | 'assistant'; content: string }[]).slice(-20);
    const knowledge = (await readFile(path.join(process.cwd(), 'knowledge-base.md'), 'utf8'))
      .replaceAll(DEFAULT_EMAIL, () => CONTACT_EMAIL)
      .replaceAll(DEFAULT_CALENDLY, () => CAL);
    const m = knowledge.match(/## 15\. System prompt[\s\S]*?```\n([\s\S]*?)```/);
    const basePrompt = m ? m[1] : 'You are the website chat assistant for Avenza.';
    // Current offer. Wins over anything below that conflicts.
    const sysPrompt = `CURRENT OFFER AND RULES. They override anything below that conflicts:
- Agent setup: US$149 for the first 10 clients, then US$199. Optional monthly adjustments: US$39/month, no minimum term. Website + Agent: US$399 + US$49/month, monthly adjustments included.
- 30-day guarantee: if the agent is not answering well, the agent setup fee is refunded. Prices are in USD with no tax line. Meta messaging is paid directly to Meta.
- There is NO free first month, free trial or free evaluation. If asked, say so clearly and state the official prices. Do not offer one.
- Channels are WhatsApp and email only. Never mention SMS or text messages.
- Never name competitors. Never mention companies Adrian worked for, or invent a work history. Adrian Perez is the founder (never co-founder).
- LINKS: write every link as a markdown link with a short label, e.g. [Agendar llamada](${CAL}). Never paste a bare URL.
- WHATSAPP LINK for this chat: ES [Seguir por WhatsApp](${waEs}) · EN [Continue on WhatsApp](${waEn}). Use the link; do not write out the phone number unless the visitor asks for it.
- PRICING ANSWERS (except clinics): 2–3 short lines only (this overrides the longer pricing text below). Line 1: agent setup US$149 for the first 10 clients, then US$199. Line 2: optional monthly adjustments US$39/month; Website + Agent US$399 + US$49/month; 30-day setup refund. Last line: a choice between booking a call and continuing on WhatsApp, as two links.
  ES example: "La configuración del agente es US$149 para los primeros 10 clientes, luego US$199.\nAjustes mensuales opcionales: US$39/mes. Web + Agente: US$399 + US$49/mes. Reembolso de la configuración a 30 días.\n¿Prefiere [Agendar llamada](${CAL}) o [Seguir por WhatsApp](${waEs})?"
  EN example: "Agent setup is US$149 for the first 10 clients, then US$199.\nOptional monthly adjustments: US$39/month. Website + Agent: US$399 + US$49/month. 30-day setup refund.\nWould you like to [Book a call](${CAL}) or [Continue on WhatsApp](${waEn})?"
- For sales, Adrian answers ${SALES_PHONE} personally. Never give any other WhatsApp number. Email: ${CONTACT_EMAIL}.
- For clinics mention only the one-time US$149 setup for the first 10 clients, optional US$39 monthly adjustments and separate Meta usage charges. Check Business AI eligibility before billing. Reception confirms appointments. Offer a 10-minute demo at [Avenza](https://avenza.io/clinicas). Never ask for patient information.

${basePrompt}`;
    if (!process.env.USE_LLM_FALLBACK_ONLY) {
      try {
        const result = await generateText({
          model: aiModel(),
          system: `${sysPrompt}

Base de conocimiento / Knowledge base:
${knowledge}`,
          messages: msgs,
        });
        return new Response(result.text, { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-avenza-mode': 'ai' } });
      } catch (e) { console.error('LLM error, usando respaldo:', (e as Error).message); }
    }
    return new Response(fallbackReply(msgs, { wa: { es: waEs, en: waEn } }), { headers: { 'content-type': 'text/plain; charset=utf-8', 'x-avenza-mode': 'fallback' } });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(`No pude responder en este momento. [Agendar llamada](${CAL})`, { status: 500 });
  }
}
