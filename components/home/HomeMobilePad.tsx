"use client";
import { useEffect } from "react";

/** Extra black footer padding on the homepage below the desktop breakpoint,
 *  so the closed chat button does not cover the last links. No side gutter.
 *  On small screens the closed launcher stays hidden while the hero demo
 *  (figure.telli-box) is in view, comes back on scroll-up, and returns after
 *  about 600ms of scroll idle (see globals.css). */
export function HomeMobilePad() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    const mq = window.matchMedia("(max-width: 1023px)");
    const root = document.documentElement;
    let last = window.scrollY;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    let heroInView = false;

    const heroEl = () => document.querySelector("figure.telli-box");

    const applyPad = () => {
      if (footer instanceof HTMLElement) footer.style.paddingBottom = mq.matches ? "calc(5.25rem + env(safe-area-inset-bottom, 0px))" : "";
      if (!mq.matches) {
        root.removeAttribute("data-launcher");
        clearTimeout(idleTimer);
      }
    };

    const setHidden = (hide: boolean) => {
      if (!mq.matches) {
        root.removeAttribute("data-launcher");
        return;
      }
      if (hide || heroInView) root.setAttribute("data-launcher", "hide");
      else root.removeAttribute("data-launcher");
    };

    const onScroll = () => {
      if (!mq.matches) return;
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      if (heroInView) {
        setHidden(true);
        return;
      }
      if (dy < -6) setHidden(false);
      else if (dy > 6) setHidden(true);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        if (!heroInView) setHidden(false);
      }, 600);
    };

    const syncHero = (el: Element | null) => {
      if (!el || !mq.matches) {
        heroInView = false;
        return;
      }
      const r = el.getBoundingClientRect();
      heroInView = r.bottom > 0 && r.top < window.innerHeight;
      setHidden(heroInView);
    };

    let io: IntersectionObserver | null = null;
    const observeHero = () => {
      io?.disconnect();
      const el = heroEl();
      syncHero(el);
      if (!el || !("IntersectionObserver" in window)) return;
      io = new IntersectionObserver(([e]) => {
        heroInView = e.isIntersecting;
        setHidden(heroInView);
      }, { threshold: 0 });
      io.observe(el);
    };

    const onMq = () => {
      applyPad();
      observeHero();
    };
    applyPad();
    observeHero();
    // The observer has decided (data-launcher set from the hero position): drop the first-paint hide.
    root.removeAttribute("data-launcher-init");
    mq.addEventListener("change", onMq);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
      clearTimeout(idleTimer);
      root.removeAttribute("data-launcher");
      root.removeAttribute("data-launcher-init");
      if (footer instanceof HTMLElement) footer.style.paddingBottom = "";
    };
  }, []);
  return null;
}
