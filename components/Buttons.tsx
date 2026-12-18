"use client";
import { CALENDLY } from "@/lib/data";
import { openCalendlyPopup } from "@/lib/calendly";
import Link from "next/link";
import { useLang, withLang } from "@/lib/i18n";

export const heroBadge =
  "inline-flex max-w-full rounded-full border border-[#E4E6E9] bg-[#F5F6F7] px-4 py-1.5 text-[12.5px] font-medium text-[#4F5359] md:text-[13px]";
export const heroCta =
  "inline-flex min-h-14 items-center gap-3 rounded-full bg-[#3A4FD1] py-2 pl-2.5 pr-6 text-left text-white transition hover:bg-[#3245AC] active:scale-[.98]";
export const heroOutline =
  "inline-flex min-h-14 items-center gap-3 rounded-full border border-[#1F1E1C] bg-white py-2 pl-2.5 pr-6 text-left text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";

export const calIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /></svg>
);

export const pillDark =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#3A4FD1] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#3245AC] active:scale-[.98]";
export const pillLight =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#E4E6E9] bg-[#F5F6F7] px-6 py-3.5 text-[15px] font-medium text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";
export const pillWhite =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F6F7] px-6 py-3.5 text-[15px] font-medium text-[#1F1E1C] transition hover:bg-[#F5F6F7] active:scale-[.98]";
export const pillGhostDark =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-white/20 active:scale-[.98]";
/* Same as pillDark: one primary CTA style. Human WhatsApp-to-Adrian uses this too. */
export const pillAccent = pillDark;

export function CalendlyLink({
  children,
  className = pillDark,
  onClick,
  ...rest
}: Omit<React.ComponentProps<"a">, "href"> & { children?: React.ReactNode }) {
  const { d } = useLang();
  return (
    <a
      {...rest}
      href={CALENDLY}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openCalendlyPopup();
      }}
    >
      {children ?? d.common.cta}
    </a>
  );
}

export function PageLink({
  href,
  children,
  className = pillLight,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { lang } = useLang();
  return (
    <Link href={withLang(href, lang)} className={className}>
      {children}
    </Link>
  );
}
