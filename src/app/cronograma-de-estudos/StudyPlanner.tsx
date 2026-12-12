"use client";
import { commercialEvent } from "@/lib/study/commercial-events";
import { useState } from "react";
import { buildWeeklyPlan, type Subject, type Session } from "@/lib/study/weekly-plan";

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const field = "min-h-11 min-w-0 w-full rounded-lg border border-white/20 bg-[#111527] px-3 py-2 text-base text-white sm:p-3";

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState<Subject[]>([{name:"",weight:2},{name:"",weight:2}]);
  const [minutes, setMinutes] = useState([60,60,60,60,60,0,0]);
  const [duration,setDuration] = useState(30);
  const [plan,setPlan] = useState<Session[][] | null>(null);
  const [error,setError] = useState("");
  function generate() {
    const valid = subjects.filter(s=>s.name.trim()).map(s=>({...s,name:s.name.trim()}));
    if (!valid.length || !minutes.some(m=>m>0)) {setError("Informe pelo menos uma disciplina e um dia disponível.");setPlan(null);return;}
    const result = buildWeeklyPlan(valid, minutes, duration);
    setError("");setPlan(result);commercialEvent("study_generated");
  }
  function exportPlan() {
    if(!plan)return;
    const content=plan.map((sessions,i)=>days[i]+"\n"+(sessions.length?sessions.map(s=>s.name+" — "+s.minutes+" min").join("\n"):"Descanso")).join("\n\n");
    const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="cronograma-varynth.txt";link.click();commercialEvent("study_export_clicked");setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div className="space-y-6">
    <form onSubmit={e=>{e.preventDefault();generate();}} className="space-y-4 rounded-2xl border border-white/10 bg-[#15182a] p-3 sm:space-y-6 sm:p-8">
      <fieldset className="space-y-3">
        <legend className="mb-2 text-lg font-bold sm:mb-3 sm:text-xl">1. Disciplinas e prioridades</legend>
        {subjects.map((subject,i)=><div key={i} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-lg border border-white/10 p-2 sm:grid-cols-[minmax(0,1fr)_160px_auto] sm:border-0 sm:p-0">
          <input aria-label={"Disciplina "+(i+1)} placeholder="Nome da disciplina" maxLength={100} className={field+" col-span-2 sm:col-span-1"} value={subject.name} onChange={e=>{setPlan(null);setSubjects(old=>old.map((s,j)=>j===i?{...s,name:e.target.value}:s));}}/>
          <select aria-label={"Prioridade da disciplina "+(i+1)} className={field} value={subject.weight} onChange={e=>{setPlan(null);setSubjects(old=>old.map((s,j)=>j===i?{...s,weight:Number(e.target.value)}:s));}}>
            <option value={1}>Baixa</option><option value={2}>Normal</option><option value={3}>Alta</option>
          </select>
          <button type="button" disabled={subjects.length===1} className="min-h-11 rounded-lg border border-white/20 px-3 text-sm disabled:opacity-40" onClick={()=>{setPlan(null);setSubjects(old=>old.filter((_,j)=>j!==i));}}>Remover</button>
        </div>)}
        <button type="button" disabled={subjects.length>=30} className="min-h-11 text-violet-300 disabled:opacity-40" onClick={()=>{setPlan(null);setSubjects(old=>[...old,{name:"",weight:2}]);}}>+ Adicionar disciplina</button>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xl font-bold">2. Tempo disponível por dia (min)</legend>
        <div className="mb-3 flex flex-wrap gap-2">{[30,60,120].map(n=><button key={n} type="button" className="min-h-11 rounded-lg border border-white/20 px-3 text-sm" onClick={()=>{setPlan(null);setMinutes([n,n,n,n,n,0,0]);}}>{n} min seg–sex</button>)}</div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {days.map((day,i)=><label key={day} className="space-y-1 text-sm"><span>{day}</span><input className={field} type="number" min={0} max={720} step={5} value={minutes[i]} onChange={e=>{setPlan(null);setMinutes(old=>old.map((m,j)=>j===i?Math.max(0,Math.min(720,Number(e.target.value)||0)):m));}}/></label>)}
        </div>
      </fieldset>
      <label className="block space-y-2"><span className="text-lg font-bold sm:text-xl">3. Duração de cada sessão</span><select className={field} value={duration} onChange={e=>{setPlan(null);setDuration(Number(e.target.value));}}>{[15,25,30,45,60,90].map(n=><option key={n} value={n}>{n} minutos</option>)}</select></label>
      <button className="min-h-12 w-full rounded-xl bg-violet-600 px-6 py-3 font-bold hover:bg-violet-500 sm:w-auto" type="submit">Gerar cronograma</button>
      {error&&<p role="alert" className="text-red-300">{error}</p>}
    </form>
    {plan&&<section aria-live="polite" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold">Seu cronograma semanal</h2><button type="button" onClick={exportPlan} className="min-h-11 w-full rounded-lg border border-violet-400 px-4 py-2 sm:w-auto">Baixar cronograma (.txt)</button></div>
      <p className="text-slate-300">Total: {Math.floor(minutes.reduce((a,b)=>a+b,0)/60)}h {minutes.reduce((a,b)=>a+b,0)%60}min por semana. As prioridades distribuem o tempo de forma proporcional aproximada.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{plan.map((sessions,i)=><article key={days[i]} className="rounded-xl border border-white/10 bg-[#15182a] p-3 sm:p-4"><h3 className="mb-3 font-bold text-violet-300">{days[i]}</h3>{sessions.length?sessions.map((s,j)=><p key={j} className="mb-2 break-words rounded-lg bg-[#22263d] p-2 text-sm">{s.name} · {s.minutes} min</p>):<p className="text-slate-400">Descanso</p>}</article>)}</div>
    </section>}
  </div>;
}
