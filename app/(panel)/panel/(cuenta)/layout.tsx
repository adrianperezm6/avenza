import { AutoRefresh } from "@/components/panel/AutoRefresh";
import { Shell } from "@/components/panel/Shell";
import { getAccount } from "@/lib/panel/account";
import { COPY } from "@/lib/panel/copy";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { company, companies, lang } = await getAccount();
  return (
    <Shell lang={lang} company={company} companies={companies} base="/panel">
      {company ? <>{children}<AutoRefresh /></> : <p>{COPY[lang].noCompany}</p>}
    </Shell>
  );
}
