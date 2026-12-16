"use client";
import { usePathname } from "next/navigation";
import { useLang, type Lang } from "@/lib/i18n";
import { pairOf, enSwitchTarget } from "@/lib/i18n/routes";

/**
 * ES/EN switch. On pages with an English URL it is a real link to the paired page (/soluciones ⇄ /en/solutions),
 * keeping the query (utm_*) and hash. Pages without an English URL keep the client-side swap.
 */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, d } = useLang();
  const pathname = usePathname() || "/";
  const exact = pairOf(pathname);
  // Spanish articles have no English version: EN goes to the English blog index instead of a client-side no-op.
  const fallback = !exact && lang === "es" ? enSwitchTarget(pathname) : null;
  const pair = exact ?? (fallback ? { lang: "en" as Lang, path: fallback.path } : null);
  const opts: { v: Lang; short: string; label: string }[] = [
    { v: "es", short: "ES", label: d.nav.langEs },
    { v: "en", short: "EN", label: d.nav.langEn },
  ];
  const hrefFor = (v: Lang) => {
    if (!pair || v === lang) return null;
    if (pair.lang !== v) return null;
    const params = new URLSearchParams(window.location.search);
    params.delete("lang");
    const q = params.toString();
    return pair.path + (q ? `?${q}` : "") + (fallback ? "" : window.location.hash);
  };
  return (
    <div role="group" aria-label={d.nav.langGroup} data-lang-toggle className={`inline-flex items-center rounded-full border border-[#E4E6E9] bg-[#F5F6F7] p-0.5 ${className}`}>
      {opts.map((o) => {
        const cls = `rounded-full px-3 py-3 text-[13px] font-semibold leading-none tracking-wide transition ${
          lang === o.v ? "bg-[#1F1E1C] text-white" : "text-[#4F5359] hover:text-[#1F1E1C]"
        }`;
        if (pair && o.v !== lang) {
          return (
            <a
              key={o.v}
              href={pair.path}
              hrefLang={fallback ? undefined : o.v}
              lang={o.v}
              aria-label={o.label}
              title={o.label}
              className={cls}
              onClick={(e) => {
                // Read the live query/hash at click time (SSR markup only has the bare path).
                const h = hrefFor(o.v);
                if (h && h !== e.currentTarget.getAttribute("href")) e.currentTarget.setAttribute("href", h);
              }}
            >
              {o.short}
            </a>
          );
        }
        return (
          <button key={o.v} type="button" lang={o.v} aria-pressed={lang === o.v} aria-label={o.label} title={o.label} onClick={() => setLang(o.v)} className={cls}>
            {o.short}
          </button>
        );
      })}
    </div>
  );
}
