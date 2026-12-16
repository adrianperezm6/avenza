"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealInit() {
  const pathname = usePathname();
  useEffect(() => {
    const mq = window.matchMedia("print");
    const syncPrint = () => document.documentElement.classList.toggle("print-media", mq.matches);
    syncPrint();
    mq.addEventListener("change", syncPrint);
    const before = () => document.documentElement.classList.add("print-media");
    const after = () => document.documentElement.classList.remove("print-media");
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.in), .reveal-scale:not(.in)")
    );
    const cleanupPrint = () => {
      mq.removeEventListener("change", syncPrint);
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
      document.documentElement.classList.remove("print-media");
    };
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return cleanupPrint;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    const viewBottom = window.scrollY + window.innerHeight;
    els.forEach((e) => {
      e.dataset.rv = "1";
      const top = e.getBoundingClientRect().top + window.scrollY;
      if (top < viewBottom) e.classList.add("in");
      else io.observe(e);
    });
    // Elements mounted after this effect (e.g. lists re-rendered on ES/EN switch) must be observed too,
    // otherwise they stay at opacity 0.
    const mo = new MutationObserver(() => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.in):not([data-rv]), .reveal-scale:not(.in):not([data-rv])")
        .forEach((e) => {
          e.dataset.rv = "1";
          const top = e.getBoundingClientRect().top + window.scrollY;
          if (top < window.scrollY + window.innerHeight) e.classList.add("in");
          else io.observe(e);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); cleanupPrint(); };
  }, [pathname]);
  return null;
}
