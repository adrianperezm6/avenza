import * as amplitude from "@amplitude/analytics-browser";
import { attributionEventProps } from "@/lib/attribution";

/**
 * One entry point for custom Amplitude events. Adds the landing page path plus the visit's
 * attribution (utm_*, fbclid and first_touch_* copies) so every event carries UTMs, not only
 * the SDK's own session/page events. Never pass message text or other personal data in props.
 *
 * `flush` sends the queue right away. Use it for clicks that leave the page (WhatsApp, Calendly,
 * mail) because in-app browsers can suspend JS before the SDK's 1s batch timer fires.
 */
export function trackEvent(name: string, props: Record<string, unknown> = {}, flush = false) {
  if (typeof window === "undefined") return;
  amplitude.track(name, { page: window.location.pathname, ...attributionEventProps(), ...props });
  if (flush) void amplitude.flush();
}
