"use client";
import { useState } from "react";
import {weekKey,recordWeek,readHistory,type WeekSnapshot} from "@/lib/study/progress-history";
import StudyHistory from "@/app/study/StudyHistory";
import AdaptiveGoal from "@/app/study/AdaptiveGoal";
import StudyProgress from "@/app/study/StudyProgress";
import ChronosSession from "@/app/study/ChronosSession";
import RecoveryPreview from "@/app/study/RecoveryPreview";
import { buildWeeklyPlan, type Subject, type Session } from "@/lib/study/weekly-plan";

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const field = "w-full rounded-lg border border-white/20 bg-[#111527] p-3 text-white";

export default function StudyPlanner({initialSubjects, initialMinutes, storageKey}: {initialSubjects?: Subject[]; initialMinutes?: number[]; storageKey?: string} = {}) {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects ?? [{name:"",weight:2},{name:"",weight:2}]);
  const [minutes, setMinutes] = useState(initialMinutes ?? [60,60,60,60,60,0,0]);
  const [duration,setDuration] = useState(30);
  const [plan,setPlan] = useState<Session[][] | null>(null);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [completed,setCompleted] = useState<string[]>([]);
  const [history,setHistory]=useState<WeekSnapshot[]>([]);
  const [planWeek,setPlanWeek]=useState(()=>weekKey(new Date()));
  function savePlan() {
    if(!storageKey || !plan)return;
    try {localStorage.setItem(storageKey,JSON.stringify({subjects,minutes,duration,completed,plan,week:planWeek}));const next=recordWeek(readHistory(localStorage.getItem(storageKey+":history")),planWeek,plan,completed);localStorage.setItem(storageKey+":history",JSON.stringify(next));setHistory(next);setNotice("Cronograma e histórico salvos neste navegador.");}
    catch {setNotice("Não foi possível salvar o cronograma.");}
  }
  function restorePlan() {
    if(!storageKey)return;
    try {
      const raw=localStorage.getItem(storageKey);
      if(!raw){setNotice("Nenhum cronograma salvo.");return;}
      const p=JSON.parse(raw);
      if(!Array.isArray(p.subjects)||p.subjects.length<1||p.subjects.length>30||!p.subjects.every((s:Subject)=>s&&typeof s.name==="string"&&s.name.length<=100&&[1,2,3].includes(s.weight))||!Array.isArray(p.minutes)||![15,25,30,45,60,90].includes(p.duration)||!p.minutes.some((n:number)=>n>0))throw Error("invalid");
      const baseline=buildWeeklyPlan(p.subjects,p.minutes,p.duration);
      const result:Session[][]=p.plan===undefined?baseline:p.plan;
      if(!Array.isArray(result)||result.length!==7||!result.every(day=>Array.isArray(day)&&day.length<=5040&&day.every(s=>s&&typeof s.name==="string"&&s.name.trim()&&s.name.length<=100&&Number.isInteger(s.minutes)&&s.minutes>0&&s.minutes<=720)))throw Error("invalid saved plan");
      const signature=(days:Session[][])=>JSON.stringify(days.flat().map(s=>JSON.stringify([s.name,s.minutes])).sort());
      if(signature(result)!==signature(baseline))throw Error("invalid saved sessions");
      const keys=new Set(result.flatMap((day,i)=>day.map((_,j)=>i+":"+j)));
      setSubjects(p.subjects);setMinutes(p.minutes);setDuration(p.duration);setPlan(result);
      setCompleted(Array.isArray(p.completed)?[...new Set<string>(p.completed.filter((k:unknown)=>typeof k==="string"&&keys.has(k)))]:[]);
      setPlanWeek(typeof p.week==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(p.week)?p.week:weekKey(new Date()));
      setHistory(readHistory(localStorage.getItem(storageKey+":history")));
      setError("");setNotice("Cronograma recuperado.");
    }catch{setNotice("Não foi possível recuperar o cronograma salvo.");}
  }
  function generate() {
    const valid = subjects.filter(s=>s.name.trim()).map(s=>({...s,name:s.name.trim()}));
    if (!valid.length || !minutes.some(m=>m>0)) {setError("Informe pelo menos uma disciplina e um dia disponível.");setPlan(null);return;}
    const result = buildWeeklyPlan(valid, minutes, duration);
    setError("");setCompleted([]);setPlanWeek(weekKey(new Date()));setPlan(result);
  }
  function exportPlan() {
    if(!plan)return;
    const content=plan.map((sessions,i)=>days[i]+"\n"+(sessions.length?sessions.map(s=>s.name+" — "+s.minutes+" min").join("\n"):"Descanso")).join("\n\n");
    const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="cronograma-varynth.txt";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div className="space-y-6">
    {storageKey && <button type="button" onClick={restorePlan} className="rounded-lg border border-violet-400 px-4 py-2">Recuperar cronograma salvo</button>}
    {notice && <p role="status" className="text-sm text-slate-300">{notice}</p>}
    <form onSubmit={e=>{e.preventDefault();generate();}} className="space-y-6 rounded-2xl border border-white/10 bg-[#15182a] p-5 sm:p-8">
      <fieldset className="space-y-3">
        <legend className="mb-3 text-xl font-bold">1. Disciplinas e prioridades</legend>
        {subjects.map((subject,i)=><div key={i} className="grid gap-2 sm:grid-cols-[1fr_160px_auto]">
          <input aria-label={"Disciplina "+(i+1)} placeholder="Nome da disciplina" maxLength={100} className={field} value={subject.name} onChange={e=>{setPlan(null);setSubjects(old=>old.map((s,j)=>j===i?{...s,name:e.target.value}:s));}}/>
          <select aria-label={"Prioridade da disciplina "+(i+1)} className={field} value={subject.weight} onChange={e=>{setPlan(null);setSubjects(old=>old.map((s,j)=>j===i?{...s,weight:Number(e.target.value)}:s));}}>
            <option value={1}>Baixa</option><option value={2}>Normal</option><option value={3}>Alta</option>
          </select>
          <button type="button" disabled={subjects.length===1} className="rounded-lg border border-white/20 px-3 disabled:opacity-40" onClick={()=>{setPlan(null);setSubjects(old=>old.filter((_,j)=>j!==i));}}>Remover</button>
        </div>)}
        <button type="button" disabled={subjects.length>=30} className="text-violet-300 disabled:opacity-40" onClick={()=>{setPlan(null);setSubjects(old=>[...old,{name:"",weight:2}]);}}>+ Adicionar disciplina</button>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-xl font-bold">2. Minutos líquidos disponíveis por dia</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {days.map((day,i)=><label key={day} className="space-y-1 text-sm"><span>{day}</span><input className={field} type="number" min={0} max={720} step={5} value={minutes[i]} onChange={e=>{setPlan(null);setMinutes(old=>old.map((m,j)=>j===i?Math.max(0,Math.min(720,Number(e.target.value)||0)):m));}}/></label>)}
        </div>
      </fieldset>
      {storageKey && !plan && <AdaptiveGoal storageKey={storageKey} minutes={minutes} onApply={setMinutes}/>}
      <label className="block space-y-2"><span className="text-xl font-bold">3. Duração de cada sessão</span><select className={field} value={duration} onChange={e=>{setPlan(null);setDuration(Number(e.target.value));}}>{[15,25,30,45,60,90].map(n=><option key={n} value={n}>{n} minutos</option>)}</select></label>
      <button className="rounded-xl bg-violet-600 px-6 py-3 font-bold hover:bg-violet-500" type="submit">Gerar cronograma</button>
      {error&&<p role="alert" className="text-red-300">{error}</p>}
    </form>
    {plan&&<section aria-live="polite" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold">Seu cronograma semanal</h2><button type="button" onClick={exportPlan} className="rounded-lg border border-violet-400 px-4 py-2">Baixar cronograma (.txt)</button></div>
      {storageKey && <div className="space-y-2"><p>Progresso do plano: {completed.length} de {plan.flat().length} sessões</p><button type="button" onClick={savePlan} className="rounded-lg bg-violet-600 px-4 py-2">Salvar cronograma e progresso</button></div>}
      {storageKey && <StudyProgress plan={plan} completed={completed}/>}
      {storageKey && <StudyHistory history={history} week={planWeek}/>}
      {storageKey && <RecoveryPreview pending={plan.flatMap((sessions,i)=>sessions.filter((_,j)=>!completed.includes(i+":"+j)))} onApply={recovered=>{const kept=plan.map((day,i)=>day.filter((_,j)=>completed.includes(i+":"+j)));setPlan(kept.map((day,i)=>[...day,...recovered[i]]));setCompleted(kept.flatMap((day,i)=>day.map((_,j)=>i+":"+j)));setNotice("Redistribuição aplicada. Salve o cronograma para manter as mudanças. Confira os compromissos no Chronos separadamente.");}}/>}
      <p className="text-slate-300">Total: {Math.floor(minutes.reduce((a,b)=>a+b,0)/60)}h {minutes.reduce((a,b)=>a+b,0)%60}min por semana. As prioridades distribuem o tempo de forma proporcional aproximada.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{plan.map((sessions,i)=><article key={days[i]} className="rounded-xl border border-white/10 bg-[#15182a] p-4"><h3 className="mb-3 font-bold text-violet-300">{days[i]}</h3>{sessions.length?sessions.map((s,j)=><div key={j} className="mb-2 break-words rounded-lg bg-[#22263d] p-2 text-sm">{storageKey ? <label className="flex items-center gap-2"><input type="checkbox" checked={completed.includes(i+":"+j)} onChange={e=>{const key=i+":"+j;setCompleted(old=>e.target.checked?[...old,key]:old.filter(k=>k!==key));setNotice("Progresso alterado. Salve para manter as mudanças.");}}/><span>{s.name} · {s.minutes} min</span></label> : <>{s.name} · {s.minutes} min</>}{storageKey && <ChronosSession subject={s.name} minutes={s.minutes}/>}</div>):<p className="text-slate-400">Descanso</p>}</article>)}</div>
    </section>}
  </div>;
}
