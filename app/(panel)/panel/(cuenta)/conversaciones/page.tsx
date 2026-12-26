import { Conversations } from "@/components/panel/Conversations";
import type { Search } from "@/components/panel/Overview";
import { getAccount } from "@/lib/panel/account";
import { supabaseSource } from "@/lib/panel/source";

export const metadata = { title: "Conversaciones" };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  const { db, company, lang } = await getAccount();
  if (!company) return null;
  return <Conversations source={supabaseSource(db, company.id)} company={company} lang={lang} base="/panel" search={await searchParams} now={new Date().getTime()} />;
}
