"use client";
import {useState} from "react";
import {recoverSessions} from "@/lib/study/adaptive-plan";
import type {Session} from "@/lib/study/weekly-plan";
const days=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
export default function RecoveryPreview({pending,onApply}:{pending:Session[];onApply:(days:Session[][])=>void}){
 const [capacity,setCapacity]=useState<number[]>(Array(7).fill(0));
 const result=recoverSessions(pending,capacity);
 return <details className="rounded-xl border border-violet-500/30 p-4">
 <summary className="cursor-pointer font-bold">Reorganizar sessões pendentes</summary>
 <p className="my-3 text-sm text-slate-300">Informe apenas o tempo livre restante, descontando compromissos e estudos concluídos. Deixe dias passados em zero. A sugestão só altera seu cronograma após confirmação.</p>
 <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{days.map((day,i)=><label key={day} className="text-sm">{day} (min)<input type="number" min={0} max={720} step={1} value={capacity[i]} onChange={e=>setCapacity(old=>old.map((n,j)=>j===i?Math.max(0,Math.min(720,Math.trunc(Number(e.target.value)||0))):n))} className="block w-full rounded border border-white/20 bg-[#111527] p-2"/></label>)}</div>
 <p className="my-3">Pendentes: {pending.length} · Não encaixadas: {result.unscheduled.length}</p>
 {result.days.map((sessions,i)=>sessions.length>0&&<div key={i} className="mb-2 rounded bg-[#22263d] p-3"><h3 className="font-bold">{days[i]}</h3>{sessions.map((s,j)=><p key={j}>{s.name} · {s.minutes} min</p>)}</div>)}
 {result.unscheduled.length>0&&<div className="text-amber-300"><h3>Sem horário disponível</h3>{result.unscheduled.map((s,i)=><p key={i}>{s.name} · {s.minutes} min</p>)}</div>}
 <button type="button" disabled={!pending.length||result.unscheduled.length>0} onClick={()=>onApply(result.days)} className="mt-3 rounded bg-violet-600 px-4 py-2 disabled:opacity-40">Aplicar redistribuição completa</button>
 <p className="mt-2 text-xs text-slate-400">Para aplicar, todas as sessões pendentes precisam ter horário. Compromissos no Chronos não serão alterados.</p>
 </details>;
}
