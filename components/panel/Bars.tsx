type Series = { name: string; color: string };
type Column = { key: string; label: string; tick?: string; values: number[] };

function scaleTop(max: number) {
  if (max <= 4) return 4;
  const unit = 10 ** Math.floor(Math.log10(max));
  return [1, 2, 4, 6, 8, 10].map((n) => n * unit).find((n) => n >= max)!;
}

/** Stacked columns with a tooltip on hover and keyboard focus, and the same numbers in a table. */
export function Bars({ title, note, series, columns, tableLabel, columnLabel, totalLabel }: {
  title: string; note?: string; series: Series[]; columns: Column[]; tableLabel: string; columnLabel: string; totalLabel: string;
}) {
  const sum = (c: Column) => c.values.reduce((a, b) => a + b, 0);
  const top = scaleTop(Math.max(...columns.map(sum)));
  return (
    <section className="rounded-xl border border-[#E4E6E9] p-5">
      <h2 className="font-medium">{title}</h2>
      {note && <p className="mt-0.5 text-sm text-[#4F5359]">{note}</p>}
      {series.length > 1 && (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#4F5359]">
          {series.map((s) => <li key={s.name} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />{s.name}</li>)}
        </ul>
      )}
      <div className="mt-5 flex gap-2">
        <div aria-hidden className="relative h-44 w-7 text-right text-xs tabular-nums text-[#4F5359]">
          {[top, top / 2, 0].map((n, i) => <span key={n} className="absolute right-0 -translate-y-1/2" style={{ top: `${i * 50}%` }}>{n}</span>)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="relative h-44">
            {[0, 50, 100].map((y) => <div key={y} className="absolute inset-x-0 border-t border-[#E4E6E9]" style={{ top: `${y}%` }} />)}
            <div className="absolute inset-0 flex">
              {columns.map((c, i) => (
                <div key={c.key} tabIndex={0} role="img" aria-label={`${c.label}. ${series.map((s, k) => `${s.name}: ${c.values[k]}`).join(", ")}`}
                  className="group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-[2px] focus-visible:outline-offset-0">
                  {/* The first series sits on the baseline, so the last one is drawn first. */}
                  {c.values.map((v, k) => ({ v, k })).filter((x) => x.v > 0).reverse().map(({ v, k }, n) => (
                    <div key={k} className={`w-[70%] max-w-6 shrink group-hover:opacity-80 ${n === 0 ? "rounded-t" : ""}`} style={{ height: `${(v / top) * 100}%`, background: series[k].color }} />
                  ))}
                  <div className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden w-max rounded-lg border border-[#E4E6E9] bg-white px-3 py-2 text-[13px] shadow-md group-hover:block group-focus-visible:block ${i < columns.length / 3 ? "left-0" : i > (columns.length * 2) / 3 ? "right-0" : ""}`}>
                    <p className="text-[#4F5359]">{c.label}</p>
                    {series.map((s, k) => (
                      <p key={s.name} className="flex items-center gap-2"><span className="h-0.5 w-3" style={{ background: s.color }} /><strong className="font-semibold">{c.values[k]}</strong><span className="text-[#4F5359]">{s.name}</span></p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden className="mt-2 flex h-4 text-xs text-[#4F5359]">
            {columns.map((c) => <div key={c.key} className="relative min-w-0 flex-1">{c.tick && <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{c.tick}</span>}</div>)}
          </div>
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="w-fit cursor-pointer py-1 text-[#4F5359] hover:text-[#1F1E1C]">{tableLabel}</summary>
        <div className="mt-2 max-h-72 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead><tr className="border-b border-[#E4E6E9]"><th className="py-1.5 pr-3 font-medium">{columnLabel}</th>{series.map((s) => <th key={s.name} className="px-3 py-1.5 text-right font-medium">{s.name}</th>)}{series.length > 1 && <th className="py-1.5 pl-3 text-right font-medium">{totalLabel}</th>}</tr></thead>
            <tbody>{columns.map((c) => <tr key={c.key} className="border-b border-[#E4E6E9] last:border-0"><td className="py-1.5 pr-3">{c.label}</td>{c.values.map((v, k) => <td key={k} className="px-3 py-1.5 text-right">{v}</td>)}{series.length > 1 && <td className="py-1.5 pl-3 text-right">{sum(c)}</td>}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
