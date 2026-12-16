"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, withLang } from "@/lib/i18n";
import { CalendlyLink } from "./Buttons";
import { LangToggle } from "./LangToggle";

export function Navigation() {
  const pathname = usePathname();
  const { d, lang } = useLang();
  const NAV = d.nav.links.map((l) => ({ ...l, href: withLang(l.href, lang) }));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  function closeMenu() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const header = document.querySelector("header");
    const menu = document.getElementById("site-menu");
    const inerted: HTMLElement[] = [];
    document.body.querySelectorAll(":scope > *").forEach((el) => {
      if (!(el instanceof HTMLElement) || el === header || el === menu || el.hasAttribute("inert")) return;
      el.setAttribute("inert", "");
      inerted.push(el);
    });
    menu?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      inerted.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] border-b pt-[env(safe-area-inset-top,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)] backdrop-blur-xl transition-colors ${
        scrolled || open ? "border-[#E4E6E9] bg-white/95" : "border-transparent bg-white/80"
      }`}
    >
      <nav className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-8" aria-label={d.nav.mainAria}>
        <Link href={withLang("/", lang)} aria-label={d.nav.homeAria} className="flex shrink-0 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Avenza" width={1400} height={512} className="h-8 w-auto" />
        </Link>
        <div className="hidden min-w-0 items-center gap-x-5 lg:flex xl:gap-x-8">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap py-1 text-[14px] transition-colors hover:text-[#1F1E1C] xl:text-[15px] ${
                pathname === l.href.split("?")[0] ? "text-[#1F1E1C] font-medium" : "text-[#4F5359]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LangToggle />
          <CalendlyLink className="btn-glow inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-white transition active:scale-[.97]">
            {d.common.cta}
          </CalendlyLink>
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E4E6E9] bg-[#F5F6F7] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? d.nav.closeMenu : d.nav.openMenu}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          <span className="relative block h-3.5 w-4" aria-hidden>
            <span className={`absolute left-0 h-[1.5px] w-4 origin-center bg-[#1F1E1C] transition-transform ${open ? "top-[6px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-4 origin-center bg-[#1F1E1C] transition-transform ${open ? "top-[6px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
      </nav>
      {mounted && open && createPortal(
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={d.nav.mainAria}
          tabIndex={-1}
          className="fixed inset-x-0 bottom-0 z-[70] overflow-y-auto overscroll-contain bg-white outline-none lg:hidden"
          style={{ top: "var(--header-h)" }}
        >
          <div className="space-y-1 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] pt-3 pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))]">
            <div className="px-3 pb-2 pt-1"><LangToggle /></div>
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} onClick={closeMenu} className="block min-h-11 rounded-2xl px-3 py-3 text-lg font-medium leading-6 hover:bg-[#F5F6F7]">
                {l.label}
              </Link>
            ))}
            <CalendlyLink
              onClick={closeMenu}
              className="btn-glow mt-3 flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-6 py-3.5 text-[15px] font-medium text-white"
            >
              {d.common.cta}
            </CalendlyLink>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}
