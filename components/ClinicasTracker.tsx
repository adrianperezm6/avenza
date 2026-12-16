"use client";

import { useEffect, useState } from "react";
import * as amplitude from "@amplitude/analytics-browser";
import { attributionEventProps, withUtms } from "@/lib/attribution";
import { openCalendlyPopup } from "@/lib/calendly";
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/clinicas-copy";

const PAGE = "/clinicas";

/** Fires the landing page-view event (with UTMs + fbclid) and stores first-touch user properties. */
export function ClinicasTracker() {
  useEffect(() => {
    // The shared <Analytics/> in the root layout runs amplitude.init in its own effect; defer one tick
    // so init has run (the SDK also queues early calls).
    const t = setTimeout(() => {
      const props = attributionEventProps();
      const identify = new amplitude.Identify();
      for (const [k, v] of Object.entries(props)) if (k.startsWith("first_touch_")) identify.setOnce(k, v);
      amplitude.identify(identify);
      amplitude.track("clinicas_page_view", { page: PAGE, ...props });
    }, 0);
    return () => clearTimeout(t);
  }, []);
  return null;
}

const pillWhatsApp =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#3F7A4F] px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_0_24px_rgba(63,122,79,0.4)] transition hover:bg-[#346643] active:scale-[.98]";
const pillLight =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E4E6E9] bg-white px-6 py-3.5 text-[15px] font-medium text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";

export function WhatsAppCta({ label, location }: { label: string; location: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={pillWhatsApp}
      data-cta="whatsapp"
      data-cta-location={location}
      onClick={() => {
        amplitude.track("whatsapp_click", { page: PAGE, cta_location: location, label, href: WHATSAPP_URL, ...attributionEventProps() });
      }}
    >
      {label}
    </a>
  );
}

export function CalendlyCta({ label, location }: { label: string; location: string }) {
  // SSR/first paint: plain Calendly URL. After mount: same URL with the visit's UTMs appended.
  const [href, setHref] = useState(CALENDLY_URL);
  useEffect(() => setHref(withUtms(CALENDLY_URL)), []);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={pillLight}
      data-cta="calendly"
      data-cta-location={location}
      onClick={(e) => {
        const target = withUtms(CALENDLY_URL);
        amplitude.track("calendly_click", { page: PAGE, cta_location: location, label, href: target, ...attributionEventProps() });
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        // Popup widget keeps the "Demo Booked" event working; falls back to a new tab if the widget can't load.
        e.preventDefault();
        openCalendlyPopup(target);
      }}
    >
      {label}
    </a>
  );
}
