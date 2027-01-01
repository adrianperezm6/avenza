import { NextRequest, NextResponse } from "next/server";
import { lifetime, localDemo, login, loginSource, logout } from "@/lib/portal/store.mjs";

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return new NextResponse(null, { status: 403 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return new NextResponse(null, { status: 415 });
  }
  const form = await request.formData();
  const signingOut = form.get("action") === "logout";
  let token: string | null = null;
  try {
    if (!signingOut) {
      const demo = form.get("demo");
      const source = loginSource(request.headers);
      token = localDemo() && (demo === "brasa" || demo === "sonrisa")
        ? await login(demo + "@example.test", process.env.PORTAL_DEMO_PASSWORD, source)
        : await login(form.get("email"), form.get("password"), source);
      if (!token) return back("?error=login");
    }
    await logout(request.cookies.get("avenza-session")?.value);
  } catch {
    return back("?error=offline");
  }

  const response = back(signingOut ? "" : "#inicio");
  response.cookies.set("avenza-session", token ?? "", {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/dashboard", maxAge: token ? lifetime : 0,
  });
  return response;
}

function back(query: string) {
  return new NextResponse(null, {
    status: 303,
    headers: { Location: "/dashboard" + query, "Cache-Control": "no-store" },
  });
}
