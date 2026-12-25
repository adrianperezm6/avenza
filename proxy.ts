import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { toEn } from "@/lib/i18n/routes";

/** Keeps customers signed in: pages cannot write the refreshed session cookies themselves. */
async function refreshPanelSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key } = process.env;
  if (!url || !key) return response;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (all, headers) => {
        for (const { name, value } of all) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of all) response.cookies.set(name, value, options);
        for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

/**
 * 0) Customer panel → refresh the session.
 * 1) Old ?lang=en URLs → 301 to the real English page (/soluciones?lang=en → /en/solutions), keeping utm_* etc.
 *    Pages that have no English URL yet keep ?lang=en (client-side English).
 * 2) Clinic campaigns on / land on the dedicated Spanish page, retaining attribution.
 * 3) US cold-email links that land on / with utm_content=us → /en/us, with every query param kept (temporary).
 */
export async function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const path = url.pathname;
  if (path === "/panel" || path.startsWith("/panel/")) return refreshPanelSession(request);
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
    { source: "/panel/:path*" },
    { source: "/:path*", has: [{ type: "query", key: "lang", value: "en" }] },
    { source: "/", has: [{ type: "query", key: "utm_campaign", value: "clinicas" }] },
    { source: "/", has: [{ type: "query", key: "utm_content", value: "us" }] },
  ],
};
