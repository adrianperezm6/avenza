"use client";
import { useState, useTransition } from "react";
import { setOutcome } from "@/lib/panel/actions";
import { COPY } from "@/lib/panel/copy";
import { OUTCOMES, type Lang, type Outcome } from "@/lib/panel/types";

export function OutcomeSelect({ id, outcome, lang, demo }: { id: string; outcome: Outcome | null; lang: Lang; demo: boolean }) {
  const t = COPY[lang].outcome;
  const [value, setValue] = useState<string>(outcome ?? "");
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  function change(next: string) {
    const before = value;
    setValue(next);
    setFailed(false);
    if (demo) return;
    start(async () => {
      const saved = await setOutcome(id, next).catch(() => false);
      if (!saved) { setValue(before); setFailed(true); }
    });
  }
  return (
    <div className="text-sm">
      <label className="flex items-center gap-2">
        <span className="text-[#4F5359]">{t.label}</span>
        <select value={value} disabled={pending} onChange={(e) => change(e.target.value)} className="h-10 rounded-lg border border-[#E4E6E9] bg-white px-2 disabled:opacity-60">
          <option value="">{t.unset}</option>
          {OUTCOMES.map((o) => <option key={o} value={o}>{t[o]}</option>)}
        </select>
      </label>
      <p role="status" className="text-[13px] text-[#4F5359]">{failed ? t.failed : demo ? t.demo : ""}</p>
    </div>
  );
}
