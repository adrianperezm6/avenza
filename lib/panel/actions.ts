"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { COMPANY_COOKIE, LANG_COOKIE } from "./account";
import { panelReady, userClient } from "./supabase";
import { OUTCOMES, type Outcome } from "./types";

const YEAR = { path: "/panel", maxAge: 31_536_000, sameSite: "lax", httpOnly: true, secure: process.env.NODE_ENV === "production" } as const;

export async function setLang(form: FormData) {
  (await cookies()).set(LANG_COOKIE, form.get("lang") === "en" ? "en" : "es", YEAR);
  revalidatePath("/panel", "layout");
}

/** Only a preference: Row Level Security decides which companies the user can read. */
export async function setCompany(form: FormData) {
  (await cookies()).set(COMPANY_COOKIE, String(form.get("company") ?? ""), YEAR);
  redirect("/panel");
}

export async function setOutcome(id: string, value: string): Promise<boolean> {
  if (!panelReady() || (value !== "" && !OUTCOMES.includes(value as Outcome))) return false;
  const db = await userClient();
  const { data, error } = await db.from("conversations").update({ outcome: value || null }).eq("id", id).select("id");
  if (error || data.length !== 1) return false;
  revalidatePath("/panel", "layout");
  return true;
}

export type LoginState = { step: "email" | "code"; email: string; error?: "failed" | "badCode" };

export async function signIn(_: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const code = String(form.get("code") ?? "").replace(/\s/g, "");
  if (!panelReady() || !email || form.has("restart")) return { step: "email", email: "" };
  const { auth } = await userClient();
  if (!code) {
    // Access is by invitation, so this never creates users.
    const { error } = await auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
    // Unknown emails get the same answer as known ones.
    if (error && error.code !== "otp_disabled" && error.code !== "user_not_found") return { step: "email", email, error: "failed" };
    return { step: "code", email };
  }
  const { error } = await auth.verifyOtp({ email, token: code, type: "email" });
  if (error) return { step: "code", email, error: "badCode" };
  redirect("/panel");
}

export async function signOut() {
  if (panelReady()) await (await userClient()).auth.signOut({ scope: "local" });
  redirect("/panel/entrar");
}
