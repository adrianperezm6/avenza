"use client";
import{useEffect,useState,useRef}from"react";
import{useLang}from"@/lib/i18n";
import{CalendlyLink}from"./Buttons";
import{pillDark}from"./Buttons";

function Card({title,sub,children}:{title:string;sub:string;children:React.ReactNode}){
return(<div className="rounded-[28px] bg-white p-6 md:p-8"><p className="text-base font-semibold text-[#1F1E1C]">{title}</p><p className="text-xs text-[#4F5359] mb-4">{sub}</p>{children}</div>);
}

function WeeklyLeads(){
const{d}=useLang();const r=d.results;
const weeks=[{w:"1",b:11,a:14},{w:"2",b:13,a:18},{w:"3",b:12,a:22},{w:"4",b:14,a:25},{w:"5",b:12,a:27},{w:"6",b:15,a:29},{w:"7",b:13,a:31},{w:"8",b:14,a:33}];
const max=36,h=140,bw=10,gap=18,L=28;
return(<div><svg viewBox={`0 0 280 ${h+36}`} className="w-full h-auto" role="img" aria-label={r.leadsAria}>
{[0,12,24,36].map(v=>{const y=h-(v/max)*h+8;return(<g key={v}><line x1={L} x2={270} y1={y} y2={y} stroke="rgba(15,23,42,.12)" strokeWidth="1"/><text x={L-6} y={y+3} textAnchor="end" fontSize="8" fill="#4F5359">{v}</text></g>);})}
{weeks.map((q,i)=>{const x=L+8+i*gap,hb=(q.b/max)*h,ha=(q.a/max)*h;return(<g key={q.w}><rect x={x} y={h-hb+8} width={bw} height={hb} rx="2" fill="#4F5359"/><rect x={x+bw+2} y={h-ha+8} width={bw} height={ha} rx="2" fill="#1F1E1C"/><text x={x+bw} y={h+24} textAnchor="middle" fontSize="8" fill="#4F5359">{r.weekPrefix}{q.w}</text></g>);})}
</svg><div className="mt-2 flex gap-4 text-[12px] text-[#4F5359]"><span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#4F5359] inline-block"/>{r.before}</span><span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#1F1E1C] inline-block"/>{r.withAvenza}</span><span className="ml-auto font-medium text-[#1F1E1C]">{r.leadsRange}</span></div></div>);
}

function ResponseLine(){
const{d}=useLang();const r=d.results;
const pts=[[0,180],[3,95],[6,42],[9,18],[12,8],[15,2.1],[18,1.4],[21,1.1],[24,0.9],[27,0.75],[30,0.7]] as [number,number][];
const maxY=200,w=280,h=140,pl=32,pr=8,pt=10,pb=28,pw=w-pl-pr,ph=h-pt-pb;
const X=(d:number)=>pl+(d/30)*pw; const Y=(m:number)=>pt+ph-(Math.min(m,maxY)/maxY)*ph;
const line=pts.map(([d,m],i)=>`${i?"L":"M"}${X(d)},${Y(m)}`).join(" ");
const area=`M${X(0)},${Y(pts[0][1])} ${pts.map(([d,m])=>`L${X(d)},${Y(m)}`).join(" ")} L${X(30)},${pt+ph} L${X(0)},${pt+ph} Z`;
return(<div><svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={r.respAria}>
{[0,50,100,150,200].map(v=>{const y=Y(v);return(<g key={v}><line x1={pl} x2={w-pr} y1={y} y2={y} stroke="rgba(15,23,42,.12)" strokeWidth="1"/><text x={pl-4} y={y+3} textAnchor="end" fontSize="8" fill="#4F5359">{v}</text></g>);})}
<path d={area} fill="#1F1E1C" fillOpacity="0.06"/><path d={line} fill="none" stroke="#1F1E1C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
{pts.filter((_,i)=>i%2===0||i===pts.length-1).map(([d,m])=>(<circle key={d} cx={X(d)} cy={Y(m)} r="3" fill="#1F1E1C"/>))}
{[0,10,20,30].map(q=>(<text key={q} x={X(q)} y={h-8} textAnchor="middle" fontSize="8" fill="#4F5359">{r.dayPrefix}{q}</text>))}
</svg><div className="mt-2 flex justify-between text-[12px] text-[#4F5359]"><span>{r.avgMinutes}</span><span className="font-medium text-[#1F1E1C]">{r.respRange}</span></div></div>);
}

function LeadDonut(){
const{d}=useLang();const rs=d.results;
const slices=[{label:rs.slices[0],pct:54,color:"#1F1E1C"},{label:rs.slices[1],pct:25,color:"#A3A19D"},{label:rs.slices[2],pct:21,color:"#4F5359"}];
const r=46,cx=70,cy=70,sw=18,circ=2*Math.PI*r; let acc=0;
return(<div className="flex items-center gap-4"><svg viewBox="0 0 140 140" className="w-32 h-32 shrink-0" role="img" aria-label={rs.mixAria}>
<circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(15,23,42,.12)" strokeWidth={sw}/>
{slices.map(s=>{const dash=(s.pct/100)*circ,gap=circ-dash,off=circ*0.25-(acc/100)*circ;acc+=s.pct;return(<circle key={s.label} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={sw} strokeDasharray={`${dash} ${gap}`} strokeDashoffset={off}/>);})}
<text x={cx} y={cy-4} textAnchor="middle" fontSize="16" fontWeight="700" fill="#1F1E1C">54%</text>
<text x={cx} y={cy+12} textAnchor="middle" fontSize="8" fill="#4F5359">{rs.qualifiedShort}</text>
</svg><ul className="space-y-2 text-xs flex-1">{slices.map(s=>(<li key={s.label} className="flex justify-between gap-2"><span className="inline-flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:s.color}}/>{s.label}</span><span className="font-semibold">{s.pct}%</span></li>))}</ul></div>);
}



export function Results(){
const{d}=useLang();const r=d.results;const highlights=r.highlights;
const[vis,setVis]=useState(false); const ref=useRef<HTMLDivElement|null>(null);
useEffect(()=>{const el=ref.current;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)setVis(true);},{threshold:0.2}); if(el)o.observe(el); return()=>{o.disconnect();};},[]);
const imp=[{responseTime:95,visits:70},{responseTime:94,appointments:60,afterHours:100},{responseTime:97,noShow:60}] as Record<string,number>[];
const cases=r.cases.map((c,k)=>({name:c.name,type:c.type,metrics:Object.fromEntries(Object.entries(c.metrics).map(([key,v])=>[key,{before:(v as string[])[0],after:(v as string[])[1],improvement:imp[k][key]}]))}));
return(
<section className="px-5 pb-10 pt-32 md:px-8 md:pt-44"><div className="mx-auto max-w-[1280px]">
<div className="reveal mx-auto max-w-4xl text-center"><h1 className="h-display text-5xl md:text-7xl">{r.title}</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4F5359] md:text-xl">{r.text}</p></div>
<div ref={ref} className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">{highlights.map((m,i)=>(<div key={i} className={`rounded-[28px] bg-[#F5F6F7] p-6 md:p-8 transition-all duration-700 ${vis?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{transitionDelay:`${i*80}ms`}}><p className="h-section text-4xl md:text-6xl">{m.value}</p><p className="mt-3 text-sm text-[#4F5359]">{m.label}</p></div>))}</div>
<p className="mt-3 text-xs text-[#4F5359]">{r.illustrative}</p>
<div className="mt-20 rounded-[32px] bg-[#F5F6F7] p-5 md:rounded-[44px] md:p-12"><div className="reveal mb-8 text-center"><h2 className="h-section text-3xl md:text-5xl">{r.panelTitle}</h2><p className="mt-3 text-sm text-[#4F5359]">{r.panelSub}</p></div>
<div className="grid gap-4 md:grid-cols-2">
<div className="reveal"><Card title={r.cardLeads} sub={r.cardLeadsSub}><WeeklyLeads/></Card></div>
<div className="reveal" style={{transitionDelay:".1s"}}><Card title={r.cardResp} sub={r.cardRespSub}><ResponseLine/></Card></div>
<div className="reveal md:col-span-2" style={{transitionDelay:".2s"}}><Card title={r.cardMix} sub={r.cardMixSub}><LeadDonut/></Card></div>
</div></div>
<div className="mt-20"><div className="reveal mb-8"><h2 className="h-section text-3xl md:text-5xl">{r.scenariosTitle}</h2><p className="mt-3 text-[#4F5359]">{r.scenariosSub}</p></div>
<div className="grid gap-4 lg:grid-cols-3">{cases.map((c,index)=>(
<div key={index} className="reveal rounded-[28px] border border-[#E4E6E9] bg-white p-7 transition hover:border-[#E4E6E9]" style={{transitionDelay:`${index*.08}s`}}>
<h3 className="text-2xl font-semibold tracking-tight">{c.name}</h3>
<p className="mb-7 mt-1 text-sm text-[#4F5359]">{c.type}</p>
<div className="space-y-6">{Object.entries(c.metrics).map(([key,metric],idx)=>(
<div key={idx}><div className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm"><span className="font-semibold">{r.metricLabels[key]||key}</span><span><span className="text-[#4F5359]">{metric.before}</span>{" → "}<span className="font-semibold">{metric.after}</span></span></div>
<div className="h-2 w-full overflow-hidden rounded-full bg-[#F5F6F7]"><div className="h-full rounded-full bg-[#1F1E1C]" style={{width:`${Math.min(metric.improvement,100)}%`}}/></div></div>
))}</div></div>))}</div></div>
<p className="mt-10 text-center text-xs text-[#4F5359]">{r.footnote}</p>
<div className="mt-10 flex justify-center"><CalendlyLink className={pillDark}/></div>
</div></section>);
}
