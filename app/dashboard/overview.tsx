"use client";

import { useRef, useState } from "react";
import type { snapshot } from "@/lib/portal/store.mjs";
import type { infer as Infer } from "zod";

type Data = Infer<typeof snapshot>;
const zone = "America/Guayaquil";
const date = new Intl.DateTimeFormat("es-EC", { timeZone: zone, day: "numeric", month: "short" });
const time = new Intl.DateTimeFormat("es-EC", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
// Ecuador mainland stays on UTC-5 year-round.
const day = (ms: number) => Math.floor((ms - 5 * 3600000) / msDay);
const stamp = (value: string) => date.format(Date.parse(value)) + " · " + time.format(Date.parse(value));
const msDay = 86400000;
const searchable = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function Activity({ leads, end }: { leads: Data["leads"]; end: number }) {
  const days = Array.from({ length: 30 }, (_, i) => end - (29 - i) * msDay);
  const totals = new Map<number, number>();
  for (const lead of leads) {
    const timestamps = lead.messages.map(m => Date.parse(m.at)).filter(at => at <= end);
    for (const key of new Set(timestamps.map(day))) {
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
  }
  const counts = days.map(d => totals.get(day(d)) ?? 0);
  const peak = Math.max(1, ...counts);
  const line = counts.map((n, i) => (i * 20) + "," + (110 - n * 100 / peak)).join(" ");
  return <section>
    <h2>Conversaciones por día</h2>
    <svg className="chart" viewBox="0 0 580 110" preserveAspectRatio="none" role="img"
      aria-label={"Conversaciones por día: " + counts.join(", ")}>
      <defs><linearGradient id="fill" x2="0" y2="1">
        <stop stopColor="#4055cb" stopOpacity=".22" /><stop offset="1" stopColor="#4055cb" stopOpacity=".02" />
      </linearGradient></defs>
      <polygon points={"0,110 " + line + " 580,110"} fill="url(#fill)" />
      <polyline points={line} fill="none" stroke="#3A4FD1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      {counts.map((n, i) => <rect key={i} x={i * 20 - 10} y="0" width="20" height="110" fill="transparent">
        <title>{date.format(days[i]) + ": " + n}</title></rect>)}
    </svg>
    <div className="axis">{[0, 10, 20, 29].map(i => <small key={i}>{date.format(days[i])}</small>)}</div>
  </section>;
}

export default function Overview({ data, updated, demo }: { data: Data; updated: string; demo: boolean }) {
  const [selected, select] = useState(0);
  const [query, search] = useState("");
  const conversationHeading = useRef<HTMLHeadingElement>(null);
  const leads = [...data.leads].sort((a, b) => Date.parse(b.created) - Date.parse(a.created));
  const current = leads[selected];
  const end = Date.parse(updated);
  const start = end - 29 * msDay;
  const firstDay = day(start);
  const recent = (at: string) => day(Date.parse(at)) >= firstDay && Date.parse(at) <= end;
  const chats = leads.filter(l => l.messages.some(m => recent(m.at)));
  const responseTimes = chats.flatMap(l => {
    const first = l.messages.find(m => m.sender === "cliente");
    const reply = first && l.messages.find(m => m.sender !== "cliente" && Date.parse(m.at) >= Date.parse(first.at));
    return first && reply && recent(first.at) && recent(reply.at) ? [Date.parse(reply.at) - Date.parse(first.at)] : [];
  });
  const appointments = [...data.appointments].sort((a, b) => {
    const left = Date.parse(a.at) - end;
    const right = Date.parse(b.at) - end;
    if (left < 0 && right < 0) return right - left;
    if (left < 0 || right < 0) return right < 0 ? -1 : 1;
    return left - right;
  });
  const outcomes = chats.filter(l => l.resolvedByAgent !== undefined);
  const stats = [
    ["Conversaciones", chats.length], ["Leads nuevos", leads.filter(l => recent(l.created)).length],
    ["Citas en el periodo", appointments.filter(a => recent(a.at)).length],
    ["Primera respuesta", responseTimes.length ? Math.round(responseTimes.reduce((a,b) => a+b) / responseTimes.length / 1000) + " s" : "—"],
    ["Resueltas por IA", outcomes.length ? Math.round(100 * outcomes.filter(l => l.resolvedByAgent).length / outcomes.length) + "%" : "—"],
  ];
  const term = searchable(query.trim());
  const visible = leads.map((lead, index) => ({ lead, index })).filter(({ lead: l }) =>
    searchable([l.name, l.channel, l.interest, l.status].join(" ")).includes(term));

  return <main id="panel0">
    <header><div><small>{demo ? "Datos de ejemplo · " : ""}{data.business}</small><h1>Resumen</h1></div>
      <div>{date.format(start)} – {date.format(end)} · 30 días<small>Actualizado: {stamp(updated)} (EC)</small></div></header>
    <div className="stats">{stats.map(([label, value]) =>
      <section key={label}><small>{label}</small><strong>{value}</strong></section>)}</div>
    <div className="columns">
      <div className="stack">
        <Activity leads={leads} end={end} />
        <section id="panel2">
          <div className="row"><h2>Leads · {visible.length}</h2>
            <input type="search" placeholder="Buscar leads" aria-label="Buscar leads" value={query} onChange={e => search(e.target.value)} /></div>
          <div className="scroll"><table><thead><tr><th>Nombre</th><th>Interés</th><th>Canal</th><th>Estado</th></tr></thead>
            <tbody>{visible.map(({ lead: l, index }) => <tr key={index} className={l === current ? "active" : ""}>
              <td><a href="#panel1" onClick={event => {
                event.preventDefault();
                select(index);
                conversationHeading.current?.focus();
              }}>{l.name}</a></td>
              <td>{l.interest}</td><td>{l.channel}</td><td><span>{l.status}</span></td>
            </tr>)}</tbody></table></div>
          {!visible.length && <p>No hay leads para mostrar.</p>}
        </section>
        <section id="panel4"><h2>Catálogo del agente</h2>
          <div className="catalog">{data.services.map(s => <div key={s.name}><small>{s.name}</small>
            <strong>${s.price.toFixed(2)}</strong></div>)}</div>
          {!data.services.length && <p>Sin servicios registrados.</p>}
        </section>
      </div>
      <div className="stack">
        <section id="panel1"><h2 ref={conversationHeading} tabIndex={-1}>Conversación</h2>
          {current && <><b>{current.name}</b><small>{current.channel} · {current.status}</small></>}
          <div className="messages" tabIndex={0} role="region" aria-label={current ? "Transcripción de " + current.name : "Transcripción"}>{current?.messages.map((m, i) =>
            <div className={m.sender} key={i}><small>{m.sender} · {stamp(m.at)}</small>{m.body}</div>)}
            {!current?.messages.length && <p>Sin mensajes.</p>}
          </div>
          {current?.handoff && <p className="note">Derivada a {current.handoff}</p>}
        </section>
        <section id="panel3"><h2>Agenda</h2>
          <div className="scroll">{appointments.map((a, i) => <div key={i} className="appointment">
            <strong>{date.format(Date.parse(a.at))}<small>{time.format(Date.parse(a.at))}</small></strong>
            <div>{a.name}<small>{a.service} · {a.status}</small></div>
          </div>)}</div>
          {!appointments.length && <p>Sin citas registradas.</p>}
        </section>
      </div>
    </div>
  </main>;
}
