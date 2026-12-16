"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLang } from "@/lib/i18n";
import { getVerticals } from "@/lib/data";
import { Avatar, ChannelPills } from "../Mocks";

/** True when the user asks for reduced motion. Server and first client render say false. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Roving-tabindex keyboard support for a horizontal tablist: arrows, Home, End. */
export function onTabKeys(e: React.KeyboardEvent, i: number, n: number, select: (k: number) => void, idFor: (k: number) => string) {
  let k = i;
  if (e.key === "ArrowRight") k = (i + 1) % n;
  else if (e.key === "ArrowLeft") k = (i - 1 + n) % n;
  else if (e.key === "Home") k = 0;
  else if (e.key === "End") k = n - 1;
  else return;
  e.preventDefault();
  select(k);
  requestAnimationFrame(() => document.getElementById(idFor(k))?.focus());
}

/* ---------- Hero chat that types out an existing example conversation ---------- */
type Step = { m: number; c: number; dots: boolean; done: boolean };

export function HeroChat() {
  const { d } = useLang();
  const reduce = usePrefersReducedMotion();
  const verticals = getVerticals(d);
  const [v, setV] = useState(() => Math.max(0, verticals.findIndex((x) => x.id === "autos")));
  const msgs = verticals[v].chat;
  // SSR and first paint show only the opening customer bubble (whole), so the thread never flashes then retypes.
  const firstStep = (list: typeof msgs): Step => ({ m: 0, c: list[0] && list[0][0] !== "a" ? list[0][1].length : 0, dots: false, done: false });
  const [s, setS] = useState<Step>(() => firstStep(msgs));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    let dead = false;
    let started = false;
    const run = (m: number) => {
      if (dead) return;
      if (m >= msgs.length) return setS({ m, c: 0, dots: false, done: true });
      const text = msgs[m][1];
      const agent = msgs[m][0] === "a";
      // Customer bubbles appear whole; only the agent types, after the dots.
      if (!agent) {
        setS({ m, c: text.length, dots: false, done: false });
        t = setTimeout(() => run(m + 1), 420);
        return;
      }
      setS({ m, c: 0, dots: true, done: false });
      t = setTimeout(() => {
        let c = 0;
        const type = () => {
          if (dead) return;
          c = Math.min(text.length, c + 1);
          setS({ m, c, dots: false, done: false });
          t = setTimeout(c >= text.length ? () => run(m + 1) : type, c >= text.length ? 420 : 16);
        };
        type();
      }, m === 0 ? 350 : 520);
    };
    const start = () => {
      if (started) return;
      started = true;
      run(0);
    };
    // Begin once the card is on screen (the hero is usually already in view).
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && (start(), io?.disconnect()), { threshold: 0.2 }) : null;
    if (io && rootRef.current) io.observe(rootRef.current);
    else start();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS(firstStep(msgs));
    return () => {
      dead = true;
      clearTimeout(t);
      io?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v, reduce, d.lang]);

  const st: Step = reduce ? { m: msgs.length, c: 0, dots: false, done: true } : s;
  return (
    <div>
      <div ref={rootRef} data-hero-chat className="mx-auto max-w-[440px] overflow-hidden rounded-[20px] border border-[#E4E6E9] bg-white text-left shadow-[0_20px_50px_-28px_rgba(31,30,28,.25)]" role="group" aria-label={verticals[v].label}>
        <div className="flex items-center gap-3 border-b border-[#E4E6E9] px-5 py-3.5">
          <Avatar l={d.many.team[0].l} size={30} />
          <span className="text-[15px] font-semibold">{verticals[v].label}</span>
          <span className="ml-auto text-xs text-[#4F5359]">{d.common.chatTime}</span>
        </div>
        <div className="border-b border-[#E4E6E9] px-3 py-2"><ChannelPills active={0} size="sm" /></div>
        {/* Full transcript for assistive tech; the typed version below is decorative. */}
        <ol className="sr-only">{msgs.map(([, t], i) => <li key={i}>{t}</li>)}</ol>
        <div aria-hidden="true" className="min-h-[11rem] space-y-2.5 px-5 pb-5 pt-5 max-[799px]:pr-5 min-[800px]:min-h-[300px]">
          {msgs.map(([k, t], i) => {
            const agent = k === "a";
            const typed = i < st.m || st.done ? t.length : i === st.m ? st.c : 0;
            const live = i === st.m && !st.done;
            const showDots = live && st.dots;
            return (
              <div key={`${v}-${i}`} className={`flex ${agent ? "justify-end" : ""}`}>
                {showDots ? (
                  <span className="dot-blink rounded-full bg-[#F5F6F7] px-4 py-3"><span /><span /><span /></span>
                ) : (
                  <span className={`max-w-[82%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug ${agent ? "rounded-br-md bg-[#1F1E1C] text-white" : "rounded-bl-md bg-[#F5F6F7] text-[#1F1E1C]"} ${typed === 0 ? "invisible" : ""}`}>
                    {t.slice(0, typed)}
                    {typed < t.length && <span className="invisible">{t.slice(typed)}</span>}
                    {live && agent && !st.dots && <span className="ml-px inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-current align-baseline" />}
                  </span>
                )}
              </div>
            );
          })}
          <div className={`space-y-2 pt-1 transition-opacity duration-500 ${st.done ? "opacity-100" : "invisible opacity-0"}`}>
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full border-[1.5px] border-[#1F1E1C] px-4 py-2 text-sm font-semibold text-[#1F1E1C]">
              <span className="h-2 w-2 rounded-full bg-[#1F1E1C]" /> {d.common.handoff}
            </div>
            <p className="mx-auto max-w-[22rem] text-center text-[12px] leading-snug text-[#4F5359]">{d.common.handoffNote}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2" role="group" aria-label={d.tabs.verticalsAria}>
        {verticals.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === v} onClick={() => setV(k)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition ${k === v ? "border-[#1F1E1C] bg-[#F5F6F7] text-[#1F1E1C]" : "border-transparent text-[#4F5359] hover:text-[#1F1E1C]"}`}>
            {x.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hover tilt + cursor glow for [data-fx] cards (mouse only, no reduced motion) ---------- */
export function CardFx() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cur: HTMLElement | null = null;
    let raf = 0;
    const reset = () => {
      if (!cur) return;
      cur.classList.remove("fx-on");
      cur.style.removeProperty("--rx");
      cur.style.removeProperty("--ry");
      cur = null;
    };
    const move = (e: PointerEvent) => {
      if (mq.matches || !fine.matches || e.pointerType !== "mouse") return reset();
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-fx]") ?? null;
      if (el !== cur) reset();
      if (!el) return;
      cur = el;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.classList.add("fx-on");
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
        el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      cancelAnimationFrame(raf);
      reset();
    };
  }, []);
  return null;
}
