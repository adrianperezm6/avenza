"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { es, type Dict } from "./es";
import { en } from "./en";
import { toEn } from "./routes";

export type Lang = "es" | "en";
const KEY = "avenza-lang";
const dicts: Record<Lang, Dict> = { es, en };

/** ready: the client has applied /en, ?lang=en or the saved choice (lets media wait for the final language). */
type Ctx = { lang: Lang; d: Dict; setLang: (l: Lang) => void; ready: boolean };
const LangCtx = createContext<Ctx>({ lang: "es", d: es, setLang: () => {}, ready: true });

const routeMeta: Record<string, keyof Dict["meta"]> = {
  "/": "home",
  "/en": "home",
  "/soluciones": "soluciones",
  "/como-funciona": "comoFunciona",
  "/resultados": "resultados",
  "/contacto": "contacto",
};

/**
 * The language comes from the URL. Spanish routes render Spanish and /en/... routes render English on the
 * server; the ES/EN switch navigates between the paired URLs (lib/i18n/routes.ts). Pages with no English
 * URL yet (privacy, data deletion...) still accept ?lang=en and switch on the client.
 */
export function LanguageProvider({ children, initialLang = "es" }: { children: React.ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();
  const choice = useRef<{ path: string; at: number } | null>(null);
  const effectAt = useRef(0);

  useEffect(() => {
    setReady(true);
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    const pickedHere =
      choice.current !== null &&
      (choice.current.path.replace(/\/$/, "") || "/") === path &&
      choice.current.at > effectAt.current;
    effectAt.current = performance.now();
    if (pickedHere) return;
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    if (queryLang === "en" && initialLang === "es" && !toEn(path)) {
      setLangState("en");
      try { localStorage.setItem(KEY, "en"); } catch {}
      return;
    }
    setLangState(initialLang);
  }, [pathname, initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const key = routeMeta[(pathname || "/").replace(/\/$/, "") || "/"];
    if (!key) return;
    const m = dicts[lang].meta[key];
    const apply = () => {
      if (document.title !== m.title) document.title = m.title;
      const el = document.querySelector('meta[name="description"]');
      if (el && el.getAttribute("content") !== m.description) el.setAttribute("content", m.description);
    };
    apply();
    // Next may re-apply its (Spanish) metadata after hydration; keep the selected language.
    const mo = new MutationObserver(apply);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    const t = window.setTimeout(() => mo.disconnect(), 4000);
    return () => { mo.disconnect(); window.clearTimeout(t); };
  }, [lang, pathname]);

  const setLang = useCallback((l: Lang) => {
    choice.current = { path: window.location.pathname, at: performance.now() };
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch {}
  }, []);

  const value = useMemo(() => ({ lang, d: dicts[lang], setLang, ready }), [lang, setLang, ready]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/** In English, link to the /en/... page when one exists; otherwise keep English with ?lang=en. */
export function withLang(href: string, lang: Lang) {
  if (lang !== "en" || !href.startsWith("/") || href.startsWith("/en")) return href;
  const hashIdx = href.indexOf("#");
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const pathAndQuery = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const qIdx = pathAndQuery.indexOf("?");
  const path = qIdx >= 0 ? pathAndQuery.slice(0, qIdx) : pathAndQuery;
  const params = new URLSearchParams(qIdx >= 0 ? pathAndQuery.slice(qIdx + 1) : "");
  const enPath = toEn(path);
  if (enPath) {
    params.delete("lang");
    const q = params.toString();
    return enPath + (q ? `?${q}` : "") + hash;
  }
  if (!params.get("lang")) params.set("lang", "en");
  const query = params.toString();
  return path + (query ? `?${query}` : "") + hash;
}
