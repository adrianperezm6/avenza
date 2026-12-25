import Link from "next/link";
import { setCompany, setLang, signOut } from "@/lib/panel/actions";
import { COPY } from "@/lib/panel/copy";
import type { Company, Lang } from "@/lib/panel/types";
import { NavLink } from "./NavLink";

const quiet = "min-h-10 rounded-lg px-3 text-sm text-[#4F5359] hover:bg-[#F5F6F7] hover:text-[#1F1E1C]";

export function LangButton({ lang }: { lang: Lang }) {
  const other = lang === "es" ? "en" : "es";
  return (
    <form action={setLang}>
      <button name="lang" value={other} lang={other} className={quiet}>{COPY[lang].nav.language}</button>
    </form>
  );
}

export function Shell({ lang, company, companies = [], base, children }: {
  lang: Lang; company: Company | null; companies?: Company[]; base: "/panel" | "/panel/demo"; children: React.ReactNode;
}) {
  const t = COPY[lang];
  const demo = base === "/panel/demo";
  return (
    <div lang={lang} className="min-h-svh bg-white text-[#1F1E1C]">
      <header className="border-b border-[#E4E6E9]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 md:px-6">
          <Link href={base} className="flex min-h-10 items-center gap-2.5 text-[15px] font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="" width={24} height={24} />
            {company?.name ?? "Avenza"}
          </Link>
          {company && (
            <nav aria-label={t.title} className="order-last flex w-full gap-1 md:order-none md:w-auto">
              <NavLink href={base}>{t.nav.overview}</NavLink>
              <NavLink href={`${base}/conversaciones`}>{t.nav.conversations}</NavLink>
            </nav>
          )}
          <div className="ml-auto flex items-center">
            {companies.length > 1 && (
              <form action={setCompany} className="flex items-center">
                <select key={company?.id} name="company" defaultValue={company?.id} aria-label={t.nav.company} className="h-10 max-w-40 rounded-lg border border-[#E4E6E9] bg-white px-2 text-sm">
                  {companies.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                </select>
                <button className={quiet}>{t.nav.change}</button>
              </form>
            )}
            <LangButton lang={lang} />
            {!demo && <form action={signOut}><button className={quiet}>{t.nav.signOut}</button></form>}
          </div>
        </div>
      </header>
      {demo && <p className="bg-[#F4F7FF] px-4 py-2 text-center text-sm">{t.demo}</p>}
      <main className="mx-auto max-w-[1240px] px-4 py-6 md:px-6 md:py-8">{children}</main>
    </div>
  );
}
