import type {WeekSnapshot} from "./progress-history";
export function suggestWeeklyGoal(history:WeekSnapshot[],week:string,availability:number[]){
 if(availability.length!==7||availability.some(n=>!Number.isInteger(n)||n<0||n>720))throw Error("Invalid availability");
 const capacity=availability.reduce((a,b)=>a+b,0);
 const rows=history.filter(s=>s.week<week&&s.planned>0).sort((a,b)=>a.week.localeCompare(b.week)).slice(-4);
 if(rows.length<2)return {minutes:capacity,reason:"Sem histórico suficiente; use sua disponibilidade como limite, não como obrigação."};
 const planned=rows.reduce((a,s)=>a+s.planned,0),studied=rows.reduce((a,s)=>a+s.studied,0);
 const ratio=studied/planned;
 const reference=ratio<0.6?studied/rows.length:planned/rows.length;
 const minutes=Math.min(capacity,Math.floor(reference/5)*5);
 return {minutes,reason:ratio<0.6?"Sugestão conservadora baseada no tempo concluído anteriormente.":"Sugestão baseada na carga planejada anteriormente, sem aumento automático."};
}
