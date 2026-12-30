"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { withUtms } from "@/lib/attribution";
import { openCalendlyPopup } from "@/lib/calendly";
import ChatWidget from "@/components/ChatWidget";

// Keep one start per playback, including when React reattaches the listeners.
const activePlays = new WeakSet<HTMLVideoElement>();

function attachControls() {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const menu = document.querySelector<HTMLButtonElement>(".menu");
  const language = document.querySelector<HTMLButtonElement>(".language");
  const nav = document.getElementById("nav");
  const languages = document.getElementById("languages");
  if (!menu || !language || !nav || !languages) return;
  const expanded = (button: HTMLButtonElement) => button.getAttribute("aria-expanded") === "true";
  const collapse = () => {
    menu.setAttribute("aria-expanded", "false");
    language.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    languages.hidden = true;
  };
  for (const button of [menu, language]) {
    button.addEventListener("click", () => {
      const opening = !expanded(button);
      collapse();
      if (!opening) return;
      button.setAttribute("aria-expanded", "true");
      if (button === language) languages.hidden = false;
      else {
        nav.classList.add("open");
        nav.querySelector("a")?.focus();
      }
    }, options);
  }
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element) || !event.target.closest(".trigger,.menu")) collapse();
  }, options);
  document.addEventListener("focusin", event => {
    if (!(event.target instanceof Element) || !event.target.closest("header") ||
      (expanded(language) && !event.target.closest(".drop"))) collapse();
  }, options);
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const active = [language, menu].find(expanded);
    collapse();
    active?.focus();
  }, options);
  matchMedia("(max-width:960px)").addEventListener("change", collapse, options);
  window.addEventListener("pageshow", collapse, options);
  for (const group of document.querySelectorAll<HTMLElement>(".tabs")) {
    const links = [...group.querySelectorAll("a")];
    group.addEventListener("keydown", event => {
      const index = links.findIndex(link => link === event.target);
      if (index < 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const dest: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, End: links.length - 1, Home: 0 };
      if (!Object.hasOwn(dest, event.key)) return;
      event.preventDefault();
      links[(dest[event.key] + links.length) % links.length].focus();
    }, options);
  }
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://calendly.com/"]')) {
    link.href = withUtms(link.href);
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openCalendlyPopup(link.href);
    }, options);
  }
  const film = document.querySelector<HTMLDialogElement>("dialog.film");
  const filmVideo = film?.querySelector("video");
  if (film && filmVideo) {
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-film]")) {
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        film.showModal();
        // If the browser refuses to start it, the native controls are still there.
        filmVideo.play().catch(() => {});
      }, options);
    }
    film.querySelector("button")?.addEventListener("click", () => film.close(), options);
    // The dialog has no padding, so a click on the element itself is a click on the backdrop.
    film.addEventListener("click", event => { if (event.target === film) film.close(); }, options);
    film.addEventListener("close", () => filmVideo.pause(), options);
  }
  const video = document.querySelector("video");
  if (video) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.autoplay = false;
      video.pause();
    }
    window.addEventListener("pagehide", () => video.pause(), options);
    const start = () => {
      if (activePlays.has(video)) return;
      activePlays.add(video);
      trackEvent("Demo Video Started", { autoplay_enabled: video.autoplay });
    };
    video.addEventListener("playing", start, options);
    video.addEventListener("ended", () => {
      activePlays.delete(video);
      trackEvent("Demo Video Ended", { autoplay_enabled: video.autoplay });
    }, options);
    // Muted autoplay can start before hydration and before the first listener.
    if (!video.paused && !video.ended && (video.played.length > 0 || video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA)) {
      start();
    }
  }
  return () => controller.abort();
}

export function Controls({ lang }: { lang: "es" | "en" }) {
  const path = usePathname();
  useEffect(attachControls, [path]);
  return <div className="web-assistant"><ChatWidget key={path} footerLang={lang} /></div>;
}
