import type {WeekSnapshot} from "./progress-history";
export function historyInsights(history:WeekSnapshot[],currentWeek:string):string{
 const rows=history.filter(s=>s.week<currentWeek&&s.planned>0).sort((a,b)=>a.week.localeCompare(b.week)).slice(-4);
 if(rows.length<2)return "Ainda não há duas semanas anteriores com planejamento salvo para comparar.";
 const ratio=(s:WeekSnapshot)=>Math.round(100*s.studied/s.planned);
 const latest=rows[rows.length-1],previous=rows[rows.length-2];
 const delta=ratio(latest)-ratio(previous);
 const average=Math.round(100*rows.reduce((n,s)=>n+s.studied,0)/rows.reduce((n,s)=>n+s.planned,0));
 return "Histórico acadêmico ("+rows.length+" semanas anteriores registradas):\nCumprimento ponderado: "+average+"%.\nÚltimos dois registros: "+ratio(previous)+"% → "+ratio(latest)+"% ("+(delta>0?"+":"")+delta+" pontos percentuais).\n"+(average<60?"Considere revisar a disponibilidade real e reduzir a carga se necessário.":average>=90?"O planejamento registrado apresenta alto cumprimento. Preserve descanso e revisão.":"Revise as pendências e ajuste a distribuição conforme sua rotina.")+"\nOs dados refletem sessões marcadas, não aprendizagem medida; semanas sem registro não são consideradas.";
}
