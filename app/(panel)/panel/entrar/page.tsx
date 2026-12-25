import Link from "next/link";
import { LoginForm } from "@/components/panel/LoginForm";
import { LangButton } from "@/components/panel/Shell";
import { chosenLang } from "@/lib/panel/account";
import { COPY } from "@/lib/panel/copy";
import { panelReady } from "@/lib/panel/supabase";

export default async function Page() {
  const lang = (await chosenLang()) ?? "es";
  const t = COPY[lang].login;
  return (
    <main className="mx-auto flex min-h-svh max-w-sm flex-col justify-center px-5 py-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="Avenza" width={1400} height={512} className="mb-6 h-10 w-auto self-start" />
      <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
      {panelReady() ? <LoginForm key={lang} lang={lang} /> : <p className="mt-3 text-[#4F5359]">{t.off}</p>}
      <div className="mt-8 flex items-center justify-between text-sm"><Link href="/panel/demo" className="py-2 underline underline-offset-4">{t.demo}</Link><LangButton lang={lang} /></div>
    </main>
  );
}
