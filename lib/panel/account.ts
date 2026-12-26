import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { userClient, panelReady } from "./supabase";
import type { Company, Lang } from "./types";

export const LANG_COOKIE = "panel_lang";
export const COMPANY_COOKIE = "panel_company";

export async function chosenLang(): Promise<Lang | null> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "es" || value === "en" ? value : null;
}

/** The signed-in customer and the company they are looking at. Redirects to sign-in without a session. */
export const getAccount = cache(async () => {
  if (!panelReady()) redirect("/panel/entrar");
  const db = await userClient();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/panel/entrar");
  const { data: companies, error } = await db.from("companies").select("id,name,locale,timezone,opens,closes,open_days").order("name").returns<Company[]>();
  if (error) throw new Error(error.message);
  const wanted = (await cookies()).get(COMPANY_COOKIE)?.value;
  const company = companies.find((x) => x.id === wanted) ?? companies[0] ?? null;
  return { db, companies, company, lang: (await chosenLang()) ?? company?.locale ?? "es" };
});
