"use client";
import { useActionState } from "react";
import { signIn } from "@/lib/panel/actions";
import { COPY } from "@/lib/panel/copy";
import type { Lang } from "@/lib/panel/types";

const input = "mt-1.5 h-12 w-full rounded-lg border border-[#C9CDD2] bg-white px-3 text-base";
const button = "mt-4 h-12 w-full rounded-lg bg-[#3A4FD1] font-medium text-white hover:bg-[#3245AC] disabled:opacity-60";

export function LoginForm({ lang }: { lang: Lang }) {
  const t = COPY[lang].login;
  const [state, action, pending] = useActionState(signIn, { step: "email", email: "" });
  return (
    <form action={action} className="mt-6">
      {state.step === "email" ? (
        <>
          <p className="mb-5 text-[#4F5359]">{t.intro}</p>
          <label className="block text-sm font-medium">{t.email}<input key="email" type="email" name="email" required autoComplete="email" defaultValue={state.email} className={input} /></label>
        </>
      ) : (
        <>
          <p className="mb-5 break-words text-[#4F5359]">{t.sent(state.email)}</p>
          <input type="hidden" name="email" value={state.email} />
          <label className="block text-sm font-medium">{t.code}<input key="code" name="code" required autoFocus inputMode="numeric" autoComplete="one-time-code" className={`${input} tracking-widest`} /></label>
        </>
      )}
      {state.error && <p role="alert" className="mt-3 text-sm text-[#B42318]">{t[state.error]}</p>}
      <button disabled={pending} className={button}>{state.step === "email" ? t.send : t.enter}</button>
      {state.step === "code" && <button name="restart" value="1" formNoValidate disabled={pending} className="mt-3 w-full py-2 text-sm underline underline-offset-4">{t.other}</button>}
    </form>
  );
}
