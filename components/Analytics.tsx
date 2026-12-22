"use client";

import { useEffect } from "react";
import * as amplitude from "@amplitude/analytics-browser";
import { track as vercelTrack } from "@vercel/analytics";
import { AMPLITUDE_API_KEY, rememberUtms } from "@/lib/amplitude";
import { captureAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";

let initialized = false;

function ctaKind(url: URL): string | null {
  const h = url.hostname;
  if (h.includes("calendly.com")) return "calendly";
  if (h === "wa.me" || h.includes("whatsapp.com")) return "whatsapp";
  if (url.protocol === "mailto:" || url.protocol === "tel:") return "contact";
  if (url.origin === window.location.origin && /^\/(?:contacto|en\/contact)\/?$/.test(url.pathname)) return "contact";
  return null;
}

/** Where on the page a CTA sits: nearest data-cta-location, nav/header/footer, chat widget, or section id. */
function ctaLocation(a: Element): string {
  const tagged = a.closest("[data-cta-location]");
  if (tagged) return tagged.getAttribute("data-cta-location") || "unknown";
  if (a.closest("nav") || (a.closest("header") && !a.closest("main"))) return "nav";
  if (a.closest("footer")) return "footer";
  if (a.closest("[class*='fixed']")) return "floating";
  const section = a.closest("section[id]");
  if (section) return section.id;
  const sections = Array.from(document.querySelectorAll("main section"));
  const own = a.closest("section");
  return own ? `section-${sections.indexOf(own) + 1}` : "body";
}

/** Vercel Web Analytics custom events (site-wide, independent of Amplitude). */
function vercelCta(a: HTMLAnchorElement, url: URL, kind: string | null) {
  const label = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 80);
  const agendar = kind === "calendly" || /agendar|book a call|schedule a call/i.test(label);
  const name = kind === "whatsapp" ? "cta_whatsapp" : agendar ? "cta_agendar" : null;
  if (!name) return;
  vercelTrack(name, { location: ctaLocation(a), page: window.location.pathname, label });
}

export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      try {
        const url = new URL(a.href, window.location.href);
        vercelCta(a, url, ctaKind(url));
      } catch {
        /* ignore */
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Init once per page load.
  useEffect(() => {
    if (!AMPLITUDE_API_KEY || initialized) return;
    initialized = true;
    rememberUtms();
    captureAttribution(); // persist utm_*/fbclid for the tab (and first touch) before any event fires
    amplitude.init(AMPLITUDE_API_KEY, {
      defaultTracking: {
        pageViews: { trackHistoryChanges: "pathOnly" },
        sessions: true,
        formInteractions: true,
        fileDownloads: false,
        attribution: true,
      },
    });
  }, []);

  // Listeners are registered on EVERY mount. They used to sit behind the one-time init guard, so
  // any remount of <Analytics/> (cleanup runs, guard already true) left the page with no click tracking.
  useEffect(() => {
    if (!AMPLITUDE_API_KEY) return;

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      // Do not send public checkout tokens or payment URLs to analytics.
      if (a.hasAttribute("data-checkout")) return;
      const label = (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 120);
      const kind = ctaKind(url);
      if (kind) trackEvent("CTA Clicked", { label, href: a.href, cta_type: kind, cta_location: ctaLocation(a) }, true);
      // Named click events site-wide (they used to fire only on /clinicas, which tracks its own CTAs via data-cta).
      if ((kind === "whatsapp" || kind === "calendly") && a.getAttribute("data-cta") !== kind) {
        trackEvent(kind === "whatsapp" ? "whatsapp_click" : "calendly_click", { label, href: a.href, cta_location: ctaLocation(a) }, true);
      }
      const outbound = /^https?:$/.test(url.protocol) && url.hostname !== window.location.hostname;
      if (outbound) trackEvent("Outbound Link Clicked", { label, href: a.href, domain: url.hostname }, true);
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const data = e.data as { event?: string; payload?: { event?: { uri?: string }; invitee?: { uri?: string } } } | null;
      if (!data || data.event !== "calendly.event_scheduled") return;
      trackEvent("Demo Booked", {
        event_uri: data.payload?.event?.uri,
        invitee_uri: data.payload?.invitee?.uri,
        ...rememberUtms(),
      }, true);
    };

    // The SDK only emits session_end when the NEXT session starts (30 min of inactivity, same device),
    // so a closed tab never produces one. What we can do is make sure queued events are delivered:
    // flush with the beacon transport whenever the page is hidden (visibilitychange is the reliable
    // signal on iOS and in in-app browsers; pagehide alone is not fired when the app is backgrounded).
    const onHide = () => {
      amplitude.setTransport("beacon");
      void amplitude.flush();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") onHide();
      else amplitude.setTransport("fetch");
    };
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) amplitude.setTransport("fetch");
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("message", onMessage);
    window.addEventListener("pagehide", onHide);
    window.addEventListener("pageshow", onShow);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pagehide", onHide);
      window.removeEventListener("pageshow", onShow);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return null;
}
