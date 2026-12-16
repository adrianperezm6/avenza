"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLang } from "@/lib/i18n";

export function Avatar({ l, variant = "dark", size = 36 }: { l: string; variant?: "dark" | "light" | "gray"; size?: number }) {
  const cls =
    variant === "dark"
      ? "bg-[#1F1E1C] text-white"
      : variant === "light"
      ? "bg-white text-[#1F1E1C] border-[1.5px] border-[#1F1E1C]"
      : "bg-[#4F5359] text-white";
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-semibold ${cls}`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {l}
    </span>
  );
}

export type Msg = readonly [string, string];

/** Simple monochrome channel icons (WhatsApp / Email-Correo). */
export function ChannelIcon({ name, size = 14 }: { name: string; size?: number }) {
  const n = name.toLowerCase();
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (n === "sms")
    return (<svg {...common}><rect x="3" y="4" width="18" height="13" rx="3" /><path d="M8 21l3-4" /><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" /></svg>);
  if (n === "email" || n === "correo")
    return (<svg {...common}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>);
  return (<svg {...common}><path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z" /></svg>);
}

/** Row of channel pills for the current language (WhatsApp + Correo/Email). */
export function ChannelPills({ active, size = "md", dark = false, align = "center" }: { active?: number; size?: "sm" | "md"; dark?: boolean; align?: "center" | "start" }) {
  const { d } = useLang();
  const sm = size === "sm";
  return (
    <div className={`flex flex-wrap items-center ${align === "start" ? "justify-start" : "justify-center"} ${sm ? "gap-1.5" : "gap-2"}`} aria-label={d.hero.channelsLabel}>
      {d.channels.map((c, i) => {
        const on = active === undefined || active === i;
        const cls = dark
          ? on ? "bg-white text-[#1F1E1C]" : "bg-white/15 text-white/70"
          : on && active !== undefined ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7] text-[#4F5359]";
        return (
          <span key={c} className={`inline-flex items-center rounded-full font-medium ${sm ? "gap-1 px-2.5 py-1 text-[12px]" : "gap-1.5 px-3.5 py-1.5 text-[13px]"} ${cls}`}>
            <ChannelIcon name={c} size={sm ? 11 : 14} />
            {c}
          </span>
        );
      })}
    </div>
  );
}

/** Live looping conversation (pure CSS/React, no video), with the language's channel pills. */
export function ChatLoop({ msgs, title = "Avenza", time, compact = false, channel = 0 }: { msgs: readonly Msg[]; title?: string; time?: string; compact?: boolean; channel?: number }) {
  const { d } = useLang();
  time = time ?? d.common.chatTime;
  const [n, setN] = useState(0);
  const reduce = useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  // Compact chats (hero and mid-page demos) settle on the completed thread
  // on first paint, including desktop. The empty loop beat read as a blank card.
  const steady = reduce || compact;
  useEffect(() => {
    if (steady) return;
    const id = setInterval(() => setN((x) => (x >= msgs.length + 2 ? 0 : x + 1)), 1700);
    return () => clearInterval(id);
  }, [msgs, steady]);
  const cursor = steady ? msgs.length : n;
  const shown = Math.min(cursor, msgs.length);
  const typing = !steady && cursor < msgs.length;
  const nextIsAgent = msgs[cursor]?.[0] === "a";
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-[#E4E6E9] px-5 py-3.5">
        <Avatar l={d.many.team[0].l} size={30} />
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="ml-auto text-xs text-[#4F5359]">{time}</span>
      </div>
      <div className="border-b border-[#E4E6E9] px-3 py-2">
        <ChannelPills active={channel % d.channels.length} size="sm" />
      </div>
      <div className={`flex-1 space-y-2.5 overflow-hidden pl-5 pt-5 ${compact ? "min-[800px]:min-h-[300px] min-[800px]:pr-5 min-[800px]:pb-5 max-[799px]:pb-28 max-[799px]:pr-20" : "min-h-[340px] pr-5 pb-5"}`}>
        {msgs.slice(0, shown).map(([k, t], i) => (
          <div key={`${i}-${t}`} className={`pop flex ${k === "a" ? "justify-end max-[799px]:pr-12" : ""}`}>
            <span
              className={`max-w-[82%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug ${
                k === "a" ? "rounded-br-md bg-[#1F1E1C] text-white" : "rounded-bl-md bg-[#1F1E1C]/20 text-[#1F1E1C]"
              }`}
            >
              {t}
            </span>
          </div>
        ))}
        {typing && cursor > 0 && (
          <div className={`flex ${nextIsAgent ? "justify-end" : ""}`}>
            <span className="dot-blink rounded-full bg-[#F5F6F7] px-4 py-3"><span /><span /><span /></span>
          </div>
        )}
        {cursor >= msgs.length && (
          <div className="space-y-2 max-[799px]:pr-[72px] max-[799px]:pb-3">
            <div className="pop mx-auto flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[#1F1E1C] px-4 py-2 text-sm font-semibold text-[#1F1E1C]">
              <span className="h-2 w-2 rounded-full bg-[#1F1E1C]" /> {d.common.handoff}
            </div>
            <p className="mx-auto max-w-[22rem] text-center text-[12px] leading-snug text-[#4F5359]">{d.common.handoffNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Phone rendering of the existing agents workflow animation.
 * Same lines as the owned video, set in the page type so they stay readable.
 * Desktop keeps the video.
 */
const workflow = {
  es: {
    title: "Avenza · Hilo de trabajo",
    done: "Tarea completada",
    people: [
      { l: "V", n: "Ventas" },
      { l: "O", n: "Operaciones" },
      { l: "S", n: "Soporte" },
      { l: "T", n: "Talento" },
      { l: "E", n: "Enterprise" },
    ],
    msgs: [
      { who: 0, dark: false, text: "Nuevo lead calificado: quiere visitar el departamento mañana a las 10:00." },
      { who: 0, dark: true, text: "@Operaciones, ¿la unidad sigue libre y hay agenda a esa hora?" },
      { who: 1, dark: false, text: "Confirmado: unidad disponible. Bloqueé la agenda de mañana a las 10:00." },
      { who: 2, dark: false, text: "Enviaré un recordatorio al cliente y avisaré a una persona si cancela." },
      { who: 0, dark: true, text: "Todo coordinado. Quedó listo para la visita." },
    ],
  },
  en: {
    title: "Avenza · Work thread",
    done: "Task completed",
    people: [
      { l: "Sa", n: "Sales" },
      { l: "O", n: "Operations" },
      { l: "Su", n: "Support" },
      { l: "T", n: "Talent" },
      { l: "E", n: "Enterprise" },
    ],
    msgs: [
      { who: 0, dark: false, text: "New qualified lead: wants to visit the apartment tomorrow at 10:00 AM." },
      { who: 0, dark: true, text: "@Operations, is the unit still free and is the calendar open at that time?" },
      { who: 1, dark: false, text: "Confirmed: unit available. I blocked tomorrow's calendar at 10:00 AM." },
      { who: 2, dark: false, text: "I'll send the customer a reminder and alert a person if they cancel." },
      { who: 0, dark: true, text: "All coordinated. Ready for the visit." },
    ],
  },
} as const;

export function WorkflowSheet({ label }: { label: string }) {
  const { lang } = useLang();
  const thread = lang === "en" ? workflow.en : workflow.es;
  const [active, setActive] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setActive((n) => (n + 1) % thread.people.length), 1800);
    return () => clearInterval(id);
  }, [thread.people.length]);
  return (
    <div className="overflow-hidden rounded-[24px] bg-white text-left" aria-label={label}>
      <p className="border-b border-[#E4E6E9] bg-[#F5F6F7] px-4 py-2.5 text-[13px] font-medium text-[#4F5359]">{thread.title}</p>
      <div className="flex gap-1 px-2 py-3">
        {thread.people.map((p, i) => (
          <div key={p.n} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <Avatar l={p.l} variant={active === i ? "dark" : "gray"} size={36} />
            <span className={`w-full text-center text-[12px] leading-tight ${active === i ? "font-semibold text-[#1F1E1C]" : "text-[#4F5359]"}`}>{p.n}</span>
          </div>
        ))}
      </div>
      <div className="space-y-2 px-3 pb-3">
        {thread.msgs.map((m) => {
          const who = thread.people[m.who];
          return (
            <div key={m.text} className="flex min-w-0 items-start gap-2">
              <Avatar l={who.l} variant={m.dark ? "dark" : "light"} size={28} />
              <div className={`min-w-0 flex-1 rounded-2xl px-3 py-2 ${m.dark ? "bg-[#1F1E1C] text-white" : "bg-[#F5F6F7] text-[#1F1E1C]"}`}>
                <p className={`text-[12px] font-semibold tracking-[0.04em] ${m.dark ? "text-white" : "text-[#4F5359]"}`}>{who.n.toUpperCase()}</p>
                <p className="text-[15px] leading-snug">{m.text}</p>
              </div>
            </div>
          );
        })}
        <p className="flex items-center justify-center gap-2 pt-1 text-[13px] font-medium text-[#1F1E1C]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1F1E1C] motion-safe:animate-pulse" />
          {thread.done}
        </p>
      </div>
    </div>
  );
}

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[44px] border-[10px] border-[#1F1E1C] bg-white shadow-[0_30px_80px_-30px_rgba(31,30,28,.35)]">
      <div className="mx-auto -mt-px h-5 w-24 rounded-b-2xl bg-[#1F1E1C]" />
      <div className="h-[470px] overflow-hidden rounded-b-[34px]">{children}</div>
    </div>
  );
}
