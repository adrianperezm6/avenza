import Link from "next/link";

const esAreas = ["Miami", "Miami-Dade County", "Broward County", "Palm Beach County", "South Florida"];
const enAreas = esAreas;

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]*\))/g).filter(Boolean);
  return <>{parts.map((part, i) => {
    const bold = part.match(/^\*\*(.*?)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={i} href={link[2]} className="underline underline-offset-4 hover:text-[#1F1E1C]">{link[1]}</Link>;
    return part;
  })}</>;
}

function visibleLines(copy: string) {
  return copy.split("\n").slice(0, copy.split("\n").findIndex((line) => line.startsWith("Notas para CTO:") || line.startsWith("Notes for CTO:"))).filter((line) => !/^# avenza\.io\//.test(line) && !line.startsWith("Estado:") && !line.startsWith("Status:") && !line.startsWith("**Meta title") && !line.startsWith("**Meta description"));
}

export function MiamiPage({ copy, english = false }: { copy: string; english?: boolean }) {
  const lines = visibleLines(copy);
  const heading = lines.find((line) => line.startsWith("# "))?.slice(2) ?? "";
  const date = (lines.find((line) => line.startsWith("Actualizado") || line.startsWith("Updated")) ?? "").replace(/ · \[.*$/, "");
  const questionLines = lines.filter((line) => /^\*\*.*\?\*\*$/.test(line.trim()));
  const faqs = questionLines.map((line) => {
    const at = lines.indexOf(line);
    return [line.trim().slice(2, -2), lines[at + 1]?.trim() ?? ""];
  });
  const schema = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "Organization", name: "Avenza", legalName: "Digital Drive Solutions LLC", url: "https://avenza.io", founder: { "@type": "Person", name: "Adrian Perez" } },
    ...[english ? "Website design" : "Diseño web", english ? "AI agent (email and WhatsApp)" : "Agente de IA (correo y WhatsApp)"].map((name) => ({ "@context": "https://schema.org", "@type": "Service", name, serviceType: name, provider: { "@type": "Organization", name: "Avenza", url: "https://avenza.io" }, areaServed: (english ? enAreas : esAreas).map((area) => ({ "@type": "Place", name: area })) })),
  ];

  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line || line.startsWith("# ") || line.startsWith("Actualizado") || line.startsWith("Updated") || line.startsWith("---") || /^\*\*Meta /.test(line) || /^Notas para CTO:|^Notes for CTO:/.test(line)) { i++; continue; }
    if (line.startsWith("## ")) { blocks.push(<h2 key={i} className="h-section mt-16 border-t border-[#E4E6E9] pt-12 text-3xl md:text-5xl">{line.slice(3)}</h2>); i++; continue; }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().slice(1, -1).split("|").map((x) => x.trim());
        if (!cells.every((x) => /^:?-+:?$/.test(x))) rows.push(cells);
        i++;
      }
      blocks.push(<div key={i} className="mt-7 overflow-x-auto rounded-3xl bg-[#F5F6F7] p-5 md:p-8"><table className="w-full min-w-[600px] text-left text-sm md:text-base"><tbody className="divide-y divide-[#E4E6E9]">{rows.map((row, n) => <tr key={n}>{row.map((cell, c) => n === 0 ? <th key={c} className="py-3 pr-5 font-medium"><Inline text={cell} /></th> : c === 0 ? <th key={c} className="py-3 pr-5 font-medium"><Inline text={cell} /></th> : <td key={c} className="py-3 pr-5"><Inline text={cell} /></td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) items.push(lines[i++].trim().slice(2));
      blocks.push(<ul key={i} className="mt-7 list-disc space-y-3 pl-6 leading-relaxed text-[#4F5359]">{items.map((item, n) => <li key={n}><Inline text={item} /></li>)}</ul>); continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) items.push(lines[i++].trim().replace(/^\d+\. /, ""));
      blocks.push(<ol key={i} className="mt-7 space-y-4">{items.map((item, n) => <li key={n} className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><Inline text={item} /></li>)}</ol>); continue;
    }
    if (/^\*\*\[.*\]\*\*/.test(line)) {
      const label = line.match(/^\*\*\[(.*?)\]\*\*/)?.[1] ?? "";
      blocks.push(<p key={i} className="mt-8"><Link href="/contacto" className="inline-flex min-h-11 items-center rounded-full bg-[#3A4FD1] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3245AC]">{label}</Link></p>); i++; continue;
    }
    if (/^\*\*.*\?\*\*$/.test(line)) {
      blocks.push(<h3 key={i} className="mt-6 text-lg font-medium md:text-xl"><Inline text={line} /></h3>); i++; continue;
    }
    if (/^\*\*[^*]+\.\*\*/.test(line)) {
      blocks.push(<p key={i} className="mt-5 leading-relaxed text-[#4F5359]"><Inline text={line} /></p>); i++; continue;
    }
    if (line.startsWith("Footer:") || line.startsWith("Footer:")) {
      const footer = line.replace(/^Footer:\s*/, "");
      blocks.push(<p key={i} className="mt-10 flex flex-wrap gap-2 text-sm text-[#4F5359]"><Inline text={footer} /></p>); i++; continue;
    }
    blocks.push(<p key={i} className="mt-6 max-w-4xl leading-relaxed text-[#4F5359]"><Inline text={line.replace(/\s+\*\(.*schema.*\)\.?$/i, "")} /></p>); i++;
  }
  return <>
    {schema.map((item, n) => <script key={n} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />)}
    <main className="px-5 pb-20 pt-32 md:px-8 md:pt-44"><div className="mx-auto max-w-5xl">
      <p className="mb-5 text-sm text-[#4F5359]"><Link href="/" className="hover:text-[#1F1E1C]">Avenza</Link> / Miami</p>
      <header className="max-w-4xl"><h1 className="h-display text-4xl md:text-7xl">{heading}</h1><p className="mt-5 text-sm text-[#4F5359]">{date}</p>
        <p className="mt-3 text-sm"><Link href={english ? "/miami/agente-ia-whatsapp" : "/en/miami/whatsapp-ai-agent"} className="underline underline-offset-4">{english ? "Español" : "English"}</Link></p>
      </header>
      <div className="mt-7">{blocks}</div>
    </div></main>
  </>;
}
