import {academicAdvice,readReviewEvents} from "./academic-advisor";
import {readHistory,weekKey} from "./progress-history";
import {historyInsights} from "./history-insights";
import {studyStorageKey} from "./account-storage";
import {getSession} from "next-auth/react";
import {buildWeeklyPlan,type Session,type Subject} from "./weekly-plan";

export async function studyDiagnostic():Promise<string>{
 const session=await getSession();
 const user=session?.user as {id?:string;email?:string}|undefined;
 const key=studyStorageKey(user,"plan");
 if(!key)return "Entre na sua conta para consultar seu planejamento acadêmico.";
 const advice=(pending:ReadonlyMap<string,number>)=>{try{return academicAdvice(readReviewEvents(localStorage.getItem(key+":review:events")),pending,Date.now());}catch{return "Histórico de revisão indisponível.";}};
 const raw=localStorage.getItem(key);
 if(!raw)return "Ainda não encontrei um cronograma salvo. Abra o Study, gere seu plano e salve o progresso.\n\n"+advice(new Map());
 const p=JSON.parse(raw);
 if(!Array.isArray(p.subjects)||p.subjects.length>30||!p.subjects.every((s:Subject)=>s&&typeof s.name==="string"&&s.name.length<=100&&[1,2,3].includes(s.weight))||!Array.isArray(p.minutes)||![15,25,30,45,60,90].includes(p.duration))throw Error("invalid plan");
 const baseline=buildWeeklyPlan(p.subjects,p.minutes,p.duration);
 const plan:Session[][]=p.plan??baseline;
 if(!Array.isArray(plan)||plan.length!==7||!plan.every(day=>Array.isArray(day)&&day.length<=5040&&day.every(s=>s&&typeof s.name==="string"&&s.name.length<=100&&Number.isInteger(s.minutes)&&s.minutes>0&&s.minutes<=720)))throw Error("invalid sessions");
 const signature=(days:Session[][])=>JSON.stringify(days.flat().map(s=>JSON.stringify([s.name,s.minutes])).sort());
 if(signature(plan)!==signature(baseline))throw Error("invalid sessions");
 const done=new Set(Array.isArray(p.completed)?p.completed:[]);
 let count=0,finished=0,total=0,studied=0;
 const pending=new Map<string,number>();
 plan.forEach((day,i)=>day.forEach((s,j)=>{count++;total+=s.minutes;if(done.has(i+":"+j)){finished++;studied+=s.minutes;}else pending.set(s.name,(pending.get(s.name)||0)+s.minutes);}));
 let historical="Histórico indisponível.";
 try{historical=historyInsights(readHistory(localStorage.getItem(key+":history")),weekKey(new Date()));}catch{/* Preserve current diagnosis if history is invalid. */}
 const lines=[...pending.entries()].sort((a,b)=>b[1]-a[1]).map(([name,min])=>name+": "+min+" min");
 return "Diagnóstico acadêmico local — último cronograma salvo.\n\nSessões concluídas: "+finished+"/"+count+".\nTempo concluído: "+studied+"/"+total+" min.\nTempo pendente: "+(total-studied)+" min.\n\n"+(lines.length?"Pendências por disciplina:\n"+lines.join("\n")+"\n\nAbra o Study e use Reorganizar sessões pendentes para distribuir a carga conforme seu tempo livre.":"Todas as sessões foram concluídas.")+"\n\n"+historical+"\n\n"+advice(pending)+"\n\nNão alterei seu cronograma nem consultei compromissos do Chronos.";
}
