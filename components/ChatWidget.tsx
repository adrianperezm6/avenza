'use client';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';
import { usePathname } from 'next/navigation';
import { SALES_PHONE, SALES_WHATSAPP, CALENDLY, whatsappLink } from '@/lib/sales';
import { trackEvent } from '@/lib/analytics';

const WA = {
  es: { text: `¿Prefieres WhatsApp? Escríbele a Adrian al ${SALES_PHONE}. Él responde personalmente.`, cta: 'Escribir a Adrian por WhatsApp', href: whatsappLink('Hola, vi avenza.io y quiero saber más sobre el agente de Meta') },
  en: { text: `Prefer WhatsApp? Message Adrian at ${SALES_PHONE}. He answers it personally.`, cta: 'Message Adrian on WhatsApp', href: whatsappLink('Hi, I saw avenza.io and want to learn more about the Meta agent') },
};
const US = {
  wa: { ...WA.en, href: SALES_WHATSAPP },
  t: { hello: "Hi! I'm Avenza's website assistant. Ask me about the agent, pricing or how to get started. Setup is from $149.", quick: ['What does the agent do?', 'How much does it cost?', 'How long does setup take?', 'Which channels does it use?'], status: 'Website assistant' },
};
/** Fallback for ES pages: same 954 line and same prefill as the ES banner. */
const WA_FLOAT = WA.es.href;

type Message = { role: 'user' | 'assistant'; content: string };
const T = {
  es: { hello: '¡Hola! Soy el asistente de Avenza. ¿En qué le puedo ayudar? Tu agente de Meta queda listo en 48 horas, desde $149.', quick: ['¿Qué servicios ofrecen?', '¿Cuánto cuesta?', 'Agentes de WhatsApp', 'Gestión de inventario'], status: 'En línea · responde en segundos', ph: 'Escribe tu mensaje...', open: 'Abrir chat', close: 'Cerrar chat', send: 'Enviar', err: `No pude conectar. [Agendar llamada](${CALENDLY})` },
  en: { hello: "Hi! I'm Avenza's assistant. Ask me about our AI agents, channels or how to get started. Your Meta agent is ready in 48 hours, from $149.", quick: ['What services do you offer?', 'How much does it cost?', 'WhatsApp agents', 'Inventory management'], status: 'Online · replies in seconds', ph: 'Type your message...', open: 'Open chat', close: 'Close chat', send: 'Send', err: `Couldn't connect. [Book a call](${CALENDLY})` },
};
/** Short label for a bare URL, so replies never show raw links. */
function linkLabel(url: string, en: boolean) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('calendly.com')) return en ? 'Book a call' : 'Agendar llamada';
    if (u.hostname === 'wa.me' || u.hostname.includes('whatsapp.com')) return en ? 'Continue on WhatsApp' : 'Seguir por WhatsApp';
    if (u.hostname.endsWith('avenza.io')) return 'avenza.io' + (u.pathname === '/' ? '' : u.pathname);
    return u.hostname.replace(/^www\./, '');
  } catch { return url; }
}
const chip = 'mx-0.5 my-0.5 inline-flex min-h-9 items-center rounded-full bg-[#1F1E1C] px-3.5 py-1 text-[13px] font-medium text-white no-underline hover:bg-[#3245AC] align-middle';
/** Renders [label](url) and bare URLs as short link buttons; strips **bold** markers. */
function Linkify({ text, en }: { text: string; en: boolean }) {
  const parts = text.replace(/\*\*([^*]+)\*\*/g, '$1').split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)]+)/g);
  return <>{parts.map((p, i) => {
    const md = p.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    const href = md ? md[2] : /^https?:\/\//.test(p) ? p.replace(/[.,;:!?]+$/, '') : null;
    if (!href) return p;
    const trail = md ? '' : p.slice(href.length);
    return <span key={i}><a href={href} target="_blank" rel="noopener noreferrer" data-cta-location="chat" className={chip}>{md ? md[1] : linkLabel(href, en)}</a>{trail}</span>;
  })}</>;
}
type WidgetProps = { variant?: 'us'; footerLang?: 'es' | 'en' };
export default function ChatWidget({ variant, footerLang }: WidgetProps = {}) {
  // The dedicated clinic page offers a short demo and a direct founder handoff.
  const pathname = usePathname();
  if (pathname === '/clinicas') return null;
  return <SalesChat variant={variant} footerLang={footerLang} />;
}

function SalesChat({ variant, footerLang }: WidgetProps) {
  const context = useLang();
  const lang = footerLang ?? context.lang; const us = variant === 'us';
  const t = us ? { ...T.en, ...US.t } : (T[lang] ?? T.es);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!footerLang) return;
    const launcher = document.getElementById('assistant-launcher');
    if (!launcher) return;
    launcher.setAttribute('aria-expanded', String(open));
    const toggle = () => {
      if (!open) trackEvent('Chat Opened', { trigger: 'footer' });
      setOpen(!open);
    };
    launcher.addEventListener('click', toggle);
    return () => launcher.removeEventListener('click', toggle);
  }, [footerLang, open]);
  const pathname = usePathname();
  const english = us || lang === 'en' || pathname === '/en/miami/whatsapp-ai-agent';
  const wa = us ? US.wa : english ? WA.en : WA.es;
  const waHref = us ? US.wa.href : english ? WA.en.href : WA_FLOAT;
  const waLabel = us ? US.wa.cta : english ? WA.en.cta : WA.es.cta;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(''); const [typing, setTyping] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('chat') !== 'open') return;
    const id = requestAnimationFrame(() => {
      setOpen(true);
      trackEvent('Chat Opened', { trigger: 'url_param' });
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing, open]);
  async function send(text: string, source: 'typed' | 'quick_reply' = 'typed') {
    const clean = text.trim(); if (!clean || typing) return;
    // Counts only: never the message text.
    trackEvent('Chat Message Sent', { source, message_number: messages.filter(m => m.role === 'user').length + 1, language: lang, chat_variant: us ? 'us' : 'site' });
    const next: Message[] = [...messages, { role: 'user', content: clean }];
    setMessages(next); setInput(''); setTyping(true);
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next, variant: us ? 'us' : undefined, lang: english ? 'en' : 'es' }) });
      const answer = await res.text();
      setMessages([...next, { role: 'assistant', content: answer || t.err }]);
    } catch { setMessages([...next, { role: 'assistant', content: t.err }]); } finally { setTyping(false); }
  }
  function submit(e: FormEvent) { e.preventDefault(); void send(input); }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const all: Message[] = [{ role: 'assistant', content: t.hello }, ...messages];
  const edge = { right: 'max(1rem, env(safe-area-inset-right, 0px))', bottom: 'max(1.25rem, env(safe-area-inset-bottom, 0px))' } as const;
  return <>
    {open && <section aria-label="Chat Avenza" className="pop fixed z-[60] flex w-[min(380px,calc(100vw-2rem-env(safe-area-inset-right,0px)))] flex-col overflow-hidden rounded-3xl border border-[#E4E6E9] bg-white/95 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(31,30,28,.25)]" style={{ right: edge.right, bottom: footerLang ? edge.bottom : 'calc(4.75rem + env(safe-area-inset-bottom, 0px))', maxHeight: 'calc(100svh - var(--header-h) - 5.5rem - env(safe-area-inset-bottom, 0px))', height: 'min(560px, calc(100svh - var(--header-h) - 5.5rem - env(safe-area-inset-bottom, 0px)))' }}>
      <header data-surface="dark" className="flex items-center gap-3 bg-[#1F1E1C] px-5 py-3 text-white">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white/20 font-semibold text-white">A</div>
        <div className="flex-1 leading-tight"><strong className="text-[15px] font-semibold">Avenza</strong><div className="flex items-center gap-1.5 text-[12px] text-white"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{t.status}</div></div>
        <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="grid h-11 w-11 place-items-center rounded-full text-2xl leading-none hover:bg-white/20">×</button>
      </header>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F5F6F7]">
        {all.map((m, i) => <div key={i} className={`max-w-[85%] px-4 py-2.5 text-[14px] leading-relaxed rounded-2xl whitespace-pre-wrap ${m.role === 'user' ? 'ml-auto bg-[#1F1E1C] text-white rounded-br-md' : 'bg-[#F5F6F7] text-[#1F1E1C] border border-[#E4E6E9] rounded-bl-md'}`}><Linkify text={m.content} en={english} /></div>)}
        {typing && <div className="dot-blink bg-white border border-[#E4E6E9] rounded-2xl rounded-bl-md px-4 py-3 w-fit"><span /><span /><span /></div>}
        {messages.length === 0 && <div className="flex flex-wrap gap-2 pt-1">{t.quick.map(q => <button key={q} onClick={() => void send(q, 'quick_reply')} className="rounded-full bg-white border border-[#E4E6E9] px-3.5 py-1.5 text-[13px] hover:bg-[#F5F6F7]">{q}</button>)}</div>}
        <div ref={bottom} />
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 p-3 border-t border-[#E4E6E9] bg-white">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder={t.ph} aria-label={t.ph} className="min-h-11 flex-1 rounded-full bg-[#F5F6F7] px-4 py-2.5 text-[14px] text-[#1F1E1C] outline-none placeholder:text-[#4F5359] focus:ring-2 focus:ring-[#1F1E1C]/30" />
        <button type="submit" aria-label={t.send} disabled={!input.trim() || typing} className="grid h-11 w-11 place-items-center rounded-full bg-[#1F1E1C] text-white disabled:opacity-30"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 11 18-8-8 18-2-8-8-2Zm8 2 5-5" /></svg></button>
      </form>
      <div className="border-t border-[#E4E6E9] bg-white px-4 py-3">
        <p className="text-[12.5px] leading-snug text-[#4F5359]">{wa.text}</p>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-[#1F1E1C] px-4 text-[14px] font-medium text-white hover:bg-[#3245AC]">{waLabel}</a>
      </div>
    </section>}
    {!footerLang && <button type="button" onClick={() => { if (!open) trackEvent('Chat Opened', { trigger: 'launcher' }); setOpen(!open); }} aria-label={open ? t.close : t.open} aria-expanded={open} className="fixed z-[60] grid h-14 w-14 place-items-center rounded-full bg-[#1F1E1C] text-white shadow-[0_8px_24px_-8px_rgba(31,30,28,.35)] transition hover:scale-105 active:scale-95" style={edge}>
      {open ? <span className="text-2xl">×</span> : <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.6 8.6 0 0 1-3.6-.8L4 20l1.3-3.5A7.3 7.3 0 0 1 4 12c0-4.4 3.6-8 8-8s8 3.1 8 7.5Z" /></svg>}
    </button>}
  </>;
}
