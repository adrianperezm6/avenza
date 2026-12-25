"use client";
import { COPY } from "@/lib/panel/copy";

export default function PanelError() {
  const t = COPY[typeof document !== "undefined" && document.documentElement.lang === "en" ? "en" : "es"];
  return (
    <main className="mx-auto max-w-sm px-5 py-24 text-center">
      <p>{t.error}</p>
      <button onClick={() => window.location.reload()} className="mt-4 h-11 rounded-lg bg-[#3A4FD1] px-5 font-medium text-white hover:bg-[#3245AC]">{t.retry}</button>
    </main>
  );
}
