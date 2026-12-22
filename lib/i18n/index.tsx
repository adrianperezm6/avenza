"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { es, type Dict } from "./es";
import { en } from "./en";
import { toEn } from "./routes";

export type Lang = "es" | "en";
const KEY = "avenza-lang";
const dicts: Record<Lang, Dict> = { es, en };

type Ctx = { lang: Lang; d: Dict; setLang: (l: Lang) => void; ready: boolean };
const LangCtx = createContext<Ctx>({ lang: "es", d: es, setLang: () => {}, ready: true });

// Public routes are rendered in the requested language on the server. The
// proxy redirects old ?lang=en links before rendering. Keep the local toggle
// for unmapped views such as the global not-found page.
export function LanguageProvider({ children, initialLang = "es" }: { children: React.ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = useCallback((choice: Lang) => {
    setLangState(choice);
    if (document.documentElement.lang.split("-")[0] !== choice) document.documentElement.lang = choice;
    try { localStorage.setItem(KEY, choice); } catch {}
  }, []);
  const value = useMemo(() => ({ lang, d: dicts[lang], setLang, ready: true }), [lang, setLang]);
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
