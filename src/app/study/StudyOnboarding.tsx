"use client";
import { useEffect, useState } from "react";
import { studyStorageKey } from "@/lib/study/account-storage";
import StudyPlanner from "@/app/cronograma-de-estudos/StudyPlanner";

const goals = ["Faculdade", "Concurso público", "ENEM ou vestibular", "Certificação profissional", "Aprendizado independente"];
const field = "w-full rounded-lg border border-white/20 bg-[#111527] p-3 text-white";
type Profile = { goal: string; target: string; subjects: string[]; minutes: number[] };
export default function StudyOnboarding() {
  const [goal, setGoal] = useState(goals[0]);
  const [target, setTarget] = useState("");
  const [subjects, setSubjects] = useState("");
  const [weekday, setWeekday] = useState(60);
  const [weekend, setWeekend] = useState(0);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(true);
  const [revision, setRevision] = useState(0);
  const [error, setError] = useState("");
  const [storageKey,setStorageKey] = useState<string | null>(null);
  const [planKey,setPlanKey]=useState<string|null>(null);
  const [ready,setReady] = useState(false);
  const [notice,setNotice] = useState("");
  useEffect(()=>{
    let active=true;
    void import("next-auth/react").then(({getSession})=>getSession()).then(session=>{
      if(!active)return;
      const user=session?.user as {id?:string;email?:string}|undefined;
      const key=studyStorageKey(user,"profile");
      if(!key){setNotice("Sem conta identificada: o perfil ficará apenas nesta sessão.");return;}
      setStorageKey(key);
      setPlanKey(studyStorageKey(user,"plan"));
      try {
        const raw=localStorage.getItem(key);
        if(!raw)return;
        const p=JSON.parse(raw) as Profile;
        if(!p || !goals.includes(p.goal) || typeof p.target!=="string" || p.target.length>150 || !Array.isArray(p.subjects) || !p.subjects.length || p.subjects.length>30 || !p.subjects.every(s=>typeof s==="string" && s.trim() && s.length<=100) || !Array.isArray(p.minutes) || p.minutes.length!==7 || !p.minutes.every(n=>Number.isInteger(n)&&n>=0&&n<=720) || !p.minutes.some(n=>n>0)) throw new Error("invalid profile");
        setGoal(p.goal);setTarget(p.target);setSubjects(p.subjects.join("\n"));setWeekday(p.minutes[0]);setWeekend(p.minutes[5]);setProfile(p);setEditing(false);
      } catch {setNotice("Não foi possível recuperar o perfil local. Configure novamente.");}
    }).catch(()=>{if(active)setNotice("Não foi possível identificar a conta. O perfil não será salvo.");}).finally(()=>{if(active)setReady(true);});
    return ()=>{active=false;};
  },[]);
  if(!ready)return <p role="status">Carregando perfil acadêmico…</p>;
  return <div className="space-y-5">
    {notice && <p role="status" className="text-sm text-slate-300">{notice}</p>}
    {editing ? <form className="space-y-4 rounded-2xl border border-violet-500/20 bg-[#15182a] p-5" onSubmit={e=>{
      e.preventDefault();
      const names = [...new Set(subjects.split("\n").map(s=>s.trim()).filter(Boolean))];
      if (!names.length || names.length>30 || names.some(s=>s.length>100) || !(weekday+weekend)) {
        setError("Informe de 1 a 30 disciplinas, com até 100 caracteres cada, e algum tempo disponível."); return;
      }
      const next={goal,target:target.trim(),subjects:names,minutes:[weekday,weekday,weekday,weekday,weekday,weekend,weekend]};
      setProfile(next);
      if(storageKey){try{localStorage.setItem(storageKey,JSON.stringify(next));setNotice("Perfil salvo neste navegador.");}catch{setNotice("Não foi possível salvar o perfil neste navegador.");}}
      setRevision(n=>n+1);setEditing(false);setError("");
    }}>
      <h3 className="text-xl font-bold">Configure seu objetivo</h3>
      <label className="block space-y-2">O que você está estudando?<select className={field} value={goal} onChange={e=>setGoal(e.target.value)}>{goals.map(g=><option key={g}>{g}</option>)}</select></label>
      <label className="block space-y-2">Meta específica (opcional)<input className={field} maxLength={150} value={target} onChange={e=>setTarget(e.target.value)} placeholder="Ex.: aprovação no concurso de escrevente"/></label>
      <label className="block space-y-2">Disciplinas (uma por linha)<textarea className={field} rows={4} maxLength={3100} value={subjects} onChange={e=>setSubjects(e.target.value)} required/></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-2">Minutos por dia útil<input className={field} type="number" min={0} max={720} step={5} required value={weekday} onChange={e=>setWeekday(Number(e.target.value))}/></label>
        <label className="block space-y-2">Minutos por dia no fim de semana<input className={field} type="number" min={0} max={720} step={5} required value={weekend} onChange={e=>setWeekend(Number(e.target.value))}/></label>
      </div>
      {error && <p role="alert" className="text-red-300">{error}</p>}
      <button type="submit" className="rounded-xl bg-violet-600 px-5 py-3 font-bold">Preparar meu planejamento</button>
    </form> : profile && <section className="rounded-xl border border-violet-500/20 p-4">
      <h3 className="font-bold">{profile.goal}</h3>
      {profile.target && <p className="break-words text-slate-300">{profile.target}</p>}
      <p className="text-sm text-slate-300">{profile.subjects.length} disciplinas · {profile.minutes.reduce((a,b)=>a+b,0)} min semanais iniciais</p>
      <button type="button" className="mt-3 text-violet-300" onClick={()=>setEditing(true)}>Editar objetivo</button>
    </section>}
    {!editing && profile && <StudyPlanner key={revision} initialSubjects={profile.subjects.map(name=>({name,weight:2}))} initialMinutes={profile.minutes} storageKey={planKey ?? undefined}/>}
    <p className="text-sm text-slate-400">O perfil de uma conta identificada é salvo neste navegador. Use o botão de salvar para manter o cronograma e o progresso neste navegador. Não há sincronização entre dispositivos.</p>
  </div>;
}
