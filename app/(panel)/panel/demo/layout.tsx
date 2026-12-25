import { Shell } from "@/components/panel/Shell";
import { chosenLang } from "@/lib/panel/account";
import { demoCompany } from "@/lib/panel/demo";

export const metadata = { title: "Demo" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const lang = (await chosenLang()) ?? "es";
  return <Shell lang={lang} company={demoCompany(lang)} base="/panel/demo">{children}</Shell>;
}
