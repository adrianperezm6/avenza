import { Overview } from "@/components/panel/Overview";
import type { Search } from "@/components/panel/Overview";
import { chosenLang } from "@/lib/panel/account";
import { demoCompany, demoSource } from "@/lib/panel/demo";

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  const lang = (await chosenLang()) ?? "es";
  const company = demoCompany(lang);
  const now = new Date().getTime();
  return <Overview source={demoSource(company, now)} company={company} lang={lang} base="/panel/demo" search={await searchParams} now={now} />;
}
