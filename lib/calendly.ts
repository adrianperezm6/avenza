import { CALENDLY } from "@/lib/data";
import { rememberUtms } from "@/lib/amplitude";

const WIDGET = "https://assets.calendly.com/assets/external/widget.js";
const CSS = "https://assets.calendly.com/assets/external/widget.css";

type CalendlyApi = { initPopupWidget: (opts: { url: string }) => void };

function withSessionUtms(base: string) {
  const url = new URL(base);
  const utm = rememberUtms();
  for (const [key, value] of Object.entries(utm)) {
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

function ensureCss() {
  if (document.querySelector(`link[href="${CSS}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = CSS;
  document.head.appendChild(link);
}

/** Opens Calendly's popup so the page can hear `calendly.event_scheduled`. */
export function openCalendlyPopup(base = CALENDLY) {
  const url = withSessionUtms(base);
  const w = window as Window & { Calendly?: CalendlyApi };
  ensureCss();
  if (w.Calendly?.initPopupWidget) {
    w.Calendly.initPopupWidget({ url });
    return;
  }
  const script = document.createElement("script");
  script.src = WIDGET;
  script.async = true;
  // Opening a new window after downloading the script can trip popup blockers.
  const fallback = () => window.location.assign(url);
  script.onload = () => {
    if (w.Calendly?.initPopupWidget) w.Calendly.initPopupWidget({ url });
    else fallback();
  };
  script.onerror = fallback;
  document.body.appendChild(script);
}
