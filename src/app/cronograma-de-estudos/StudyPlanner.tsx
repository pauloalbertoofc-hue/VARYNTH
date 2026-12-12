"use client";
import { useState } from "react";

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
type Subject = { name: string; weight: number };
type Session = { name: string; minutes: number };
const field = "w-full rounded-lg border border-white/20 bg-[#111527] p-3 text-white";

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState<Subject[]>([{name:"",weight:2},{name:"",weight:2}]);
  const [minutes, setMinutes] = useState([60,60,60,60,60,0,0]);
  const [duration,setDuration] = useState(30);
  const [plan,setPlan] = useState<Session[][] | null>(null);
  const [error,setError] = useState("");
  function generate() {
    const valid = subjects.filter(s=>s.name.trim()).map(s=>({...s,name:s.name.trim()}));
    if (!valid.length || !minutes.some(m=>m>0)) {setError("Informe pelo menos uma disciplina e um dia disponível.");setPlan(null);return;}
    const allocated = valid.map(()=>0);
    const result = minutes.map(total=>{
      const sessions:Session[]=[];
      for(let remaining=total;remaining>0;) {
        let best=0;
        for(let i=1;i<valid.length;i++) if(allocated[i]/valid[i].weight<allocated[best]/valid[best].weight) best=i;
        const length=Math.min(remaining,duration);
        sessions.push({name:valid[best].name,minutes:length});
        allocated[best]+=length;
        remaining-=length;
      }
      return sessions;
    });
    setError("");setPlan(result);
  }
  function exportPlan() {
    if(!plan)return;
    const content=plan.map((sessions,i)=>days[i]+"\n"+(sessions.length?sessions.map(s=>s.name+" — "+s.minutes+" min").join("\n"):"Descanso")).join("\n\n");
    const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="cronograma-varynth.txt";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <div className="space-y-6">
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
      <label className="block space-y-2"><span className="text-xl font-bold">3. Duração de cada sessão</span><select className={field} value={duration} onChange={e=>{setPlan(null);setDuration(Number(e.target.value));}}>{[15,25,30,45,60,90].map(n=><option key={n} value={n}>{n} minutos</option>)}</select></label>
      <button className="rounded-xl bg-violet-600 px-6 py-3 font-bold hover:bg-violet-500" type="submit">Gerar cronograma</button>
      {error&&<p role="alert" className="text-red-300">{error}</p>}
    </form>
    {plan&&<section aria-live="polite" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold">Seu cronograma semanal</h2><button type="button" onClick={exportPlan} className="rounded-lg border border-violet-400 px-4 py-2">Baixar cronograma (.txt)</button></div>
      <p className="text-slate-300">Total: {Math.floor(minutes.reduce((a,b)=>a+b,0)/60)}h {minutes.reduce((a,b)=>a+b,0)%60}min por semana. As prioridades distribuem o tempo de forma proporcional aproximada.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{plan.map((sessions,i)=><article key={days[i]} className="rounded-xl border border-white/10 bg-[#15182a] p-4"><h3 className="mb-3 font-bold text-violet-300">{days[i]}</h3>{sessions.length?sessions.map((s,j)=><p key={j} className="mb-2 break-words rounded-lg bg-[#22263d] p-2 text-sm">{s.name} · {s.minutes} min</p>):<p className="text-slate-400">Descanso</p>}</article>)}</div>
    </section>}
  </div>;
}
