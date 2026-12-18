"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CalendlyLink, calIcon, pillWhite } from "./Buttons";
import * as amplitude from "@amplitude/analytics-browser";
import { attributionEventProps, withUtms } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { openCalendlyPopup } from "@/lib/calendly";
import { CLINIC_DEMO, CLINIC_DEMO_REQUEST, CLINIC_CHECKOUT, CLINIC_INVOICE } from "@/lib/sales";

export function ClinicasTracker() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const props = attributionEventProps();
      const identify = new amplitude.Identify();
      for (const [key, value] of Object.entries(props)) {
        if (key.startsWith("first_touch_")) identify.setOnce(key, value);
      }
      amplitude.identify(identify);
      trackEvent("clinicas_page_view");
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return null;
}

type DemoProps = {
  location: "nav" | "footer" | "hero" | "closing";
  className: string;
  onClick?: () => void;
};

export function SiteBookingLink(props: DemoProps) {
  const pathname = usePathname();
  if (pathname === "/clinicas") return <ClinicDemoLink {...props} />;
  return <CalendlyLink className={props.className} onClick={props.onClick} />;
}

// The global analytics listener records regular WhatsApp and Calendly clicks.
// Report intent separately. No click is evidence of a completed sale or appointment.
export function ClinicDemoLink({ location, className, onClick }: DemoProps) {
  return (
    <a
      className={className}
      href={CLINIC_DEMO ?? CLINIC_DEMO_REQUEST}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location={location}
      onClick={(event) => {
        onClick?.();
        trackEvent("Clinic Demo Clicked", {
          cta_location: location,
          channel: CLINIC_DEMO ? "calendly" : "whatsapp",
        }, true);
        if (!CLINIC_DEMO) return;
        event.currentTarget.href = withUtms(CLINIC_DEMO);
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openCalendlyPopup(event.currentTarget.href);
      }}
    >
      {location === "hero" && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F5F6F7]">{calIcon}</span>
      )}
      <span>{CLINIC_DEMO ? "Agendar demo de 10 min" : "Pedir demo de 10 min"}</span>
    </a>
  );
}

export function ClinicPurchase() {
  return (
    <div data-cta-location="clinic-offer">
      <a
        href={CLINIC_INVOICE}
        target="_blank"
        rel="noopener noreferrer"
        className={`${pillWhite} text-center text-balance`}
        onClick={() => trackEvent("Clinic Invoice Clicked", { channel: "whatsapp" }, true)}
      >
        Solicitar factura por WhatsApp
      </a>
      {CLINIC_CHECKOUT && (
        <details className="mt-4">
          <summary className="cursor-pointer py-2 text-sm underline underline-offset-4">
            ¿Adrian ya confirmó que tu cuenta es compatible?
          </summary>
          <a
            href={CLINIC_CHECKOUT}
            target="_blank"
            rel="noopener noreferrer"
            data-checkout
            className="mt-3 inline-flex min-h-11 items-center rounded-full border border-white px-6 text-sm"
            onClick={() => trackEvent("Clinic Checkout Clicked", { amount: 149, currency: "USD" }, true)}
          >
            Pagar configuración · US$149
          </a>
        </details>
      )}
    </div>
  );
}
