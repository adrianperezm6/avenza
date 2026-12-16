import React from "react";
function inline(t: string, k: string): React.ReactNode[] {
  const out: React.ReactNode[] = []; const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g; let last = 0, m, i = 0;
  while ((m = re.exec(t))) {
    out.push(t.slice(last, m.index));
    out.push(m[3] !== undefined ? <strong key={k + i++}>{m[3]}</strong> : <a key={k + i++} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    last = m.index + m[0].length;
  }
  out.push(t.slice(last)); return out;
}
const lines = (s: string, k: string) => s.split("\n").map((l, j, a) => <React.Fragment key={j}>{inline(l, k + j)}{j < a.length - 1 && <br />}</React.Fragment>);
const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Markdown simple → bloques. dropcap en el primer párrafo. limit = solo primeros N párrafos (portada). */
export function Md({ body, dropcap = true, limit, figure }: { body: string; dropcap?: boolean; limit?: number; figure?: React.ReactNode }) {
  let blocks = body.trim().split(/\n\s*\n/);
  if (limit) blocks = blocks.filter((b) => !/^(#|>|-|\|)/.test(b.trim())).slice(0, limit);
  let first = dropcap;
  return <>{blocks.map((b, i) => {
    const s = b.trim(); const k = "b" + i;
    if (s.startsWith("## ")) return <h2 key={k} className="np-h2">{s.slice(3)}</h2>;
    if (s.startsWith(">")) {
      const inner = s.split("\n").map((l) => l.replace(/^>\s?/, "")).join("\n");
      const callout = inner.match(/^\*\*(Qué significa para tu compañía|What this means for your company)\*\*\n?/);
      if (callout) {
        const rest = inner.slice(callout[0].length);
        return <aside key={k} className="np-box"><p className="np-box-h">{callout[1]}</p><p>{lines(rest, k)}</p></aside>;
      }
      const ls = inner.split("\n");
      return ls.length > 1 ? <div key={k} className="np-chat">{ls.map((l, j) => <p key={j}>{inline(l, k + j)}</p>)}</div> : <blockquote key={k} className="np-pull">{inline(inner, k)}</blockquote>;
    }
    if (s.startsWith("- ")) return <ul key={k} className="np-list">{s.split("\n").map((l, j) => <li key={j}>{inline(l.replace(/^- /, ""), k + j)}</li>)}</ul>;
    if (s.startsWith("|")) {
      const rows = s.split("\n");
      const [h, ...r] = rows.filter((l) => !/^[\s|:-]+$/.test(l));
      return <div key={k} className="np-table"><table><thead><tr>{cells(h).map((c, j) => <th key={j}>{inline(c, k + j)}</th>)}</tr></thead><tbody>{r.map((row, ri) => <tr key={ri}>{cells(row).map((c, j) => <td key={j}>{inline(c, k + ri + j)}</td>)}</tr>)}</tbody></table></div>;
    }
    const cls = first ? "np-drop" : undefined; first = false;
    const para = <p key={k} className={cls}>{lines(s, k)}</p>;
    return cls && figure ? <React.Fragment key={k}>{para}{figure}</React.Fragment> : para;
  })}</>;
}
