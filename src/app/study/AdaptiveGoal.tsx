"use client";
import {useState} from "react";
import {suggestWeeklyGoal} from "@/lib/study/adaptive-goal";
import {readHistory,weekKey} from "@/lib/study/progress-history";
const days=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
export default function AdaptiveGoal({storageKey,minutes,onApply}:{storageKey:string;minutes:number[];onApply:(next:number[])=>void}){
 const [preview,setPreview]=useState<{capacity:number[];next:number[];reason:string}|null>(null);
 const [error,setError]=useState("");
 function calculate(){
  try{
   const goal=suggestWeeklyGoal(readHistory(localStorage.getItem(storageKey+":history")),weekKey(new Date()),minutes);
   const total=minutes.reduce((a,b)=>a+b,0);
   const next=minutes.map(n=>total?Math.floor(n*goal.minutes/total):0);
   let remaining=goal.minutes-next.reduce((a,b)=>a+b,0);
   for(let i=0;i<7&&remaining>0;i++){const add=Math.min(remaining,minutes[i]-next[i]);next[i]+=add;remaining-=add;}
   setPreview({capacity:[...minutes],next,reason:goal.reason});setError("");
  }catch{setPreview(null);setError("Não foi possível calcular a sugestão.");}
 }
 const valid=preview&&preview.capacity.every((n,i)=>n===minutes[i]);
 return <section className="space-y-3 rounded-xl border border-violet-400/30 p-4">
 <h3 className="font-bold">Meta adaptativa da Athena</h3>
 <p className="text-sm">Sugestão para um novo plano, baseada na disponibilidade informada e no histórico salvo.</p>
 <button type="button" className="min-h-11 rounded-lg border px-4" onClick={calculate}>Calcular sugestão</button>
 {error&&<p role="alert">{error}</p>}
 {valid&&preview&&<div className="space-y-2"><p>{preview.reason}</p><p>Meta sugerida: {preview.next.reduce((a,b)=>a+b,0)} min</p>
 {preview.next.map((n,i)=><p key={i}>{days[i]}: {minutes[i]} → {n} min</p>)}
 <button type="button" className="min-h-11 rounded-lg bg-violet-600 px-4" onClick={()=>{onApply(preview.next);setPreview(null);}}>Usar minutos sugeridos</button>
 <button type="button" className="min-h-11 px-4" onClick={()=>setPreview(null)}>Descartar sugestão</button></div>}
 </section>;
}
