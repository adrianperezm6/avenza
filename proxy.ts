import { NextResponse, type NextRequest } from "next/server";
import { toEn } from "@/lib/i18n/routes";

/**
 * 1) Old ?lang=en URLs → 301 to the real English page (/soluciones?lang=en → /en/solutions), keeping utm_* etc.
 *    Pages that have no English URL yet keep ?lang=en (client-side English).
 * 2) Clinic campaigns on / land on the dedicated Spanish page, retaining attribution.
 * 3) US cold-email links that land on / with utm_content=us → /en/us, with every query param kept (temporary).
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const path = url.pathname;
  if (url.searchParams.get("lang") === "en") {
    const en = toEn(path);
    if (en) {
      const dest = url.clone();
      dest.pathname = en;
      dest.searchParams.delete("lang");
      return NextResponse.redirect(dest, 301);
    }
  }
  if (path === "/" && url.searchParams.get("utm_campaign") === "clinicas" && url.searchParams.get("utm_content") !== "us") {
    const dest = url.clone();
    dest.pathname = "/clinicas";
    return NextResponse.redirect(dest, 307);
  }
  if (path === "/" && url.searchParams.get("utm_content") === "us") {
    const dest = url.clone();
    dest.pathname = "/en/us";
    return NextResponse.redirect(dest, 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    { source: "/:path*", has: [{ type: "query", key: "lang", value: "en" }] },
    { source: "/", has: [{ type: "query", key: "utm_campaign", value: "clinicas" }] },
    { source: "/", has: [{ type: "query", key: "utm_content", value: "us" }] },
  ],
};
