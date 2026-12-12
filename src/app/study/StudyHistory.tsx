import type {WeekSnapshot} from "@/lib/study/progress-history";
export default function StudyHistory({history,week}:{history:WeekSnapshot[];week:string}){
 const recent=[...history].sort((a,b)=>b.week.localeCompare(a.week)).slice(0,8);
 return <section className="space-y-3 rounded-xl border border-white/10 bg-[#15182a] p-5">
 <h3 className="text-xl font-bold">Evolução semanal</h3>
 <p className="text-sm text-slate-300">Semana do plano: {week}. O histórico é atualizado ao salvar, neste navegador.</p>
 {!recent.length&&<p>Salve seu cronograma para iniciar o histórico.</p>}
 {recent.map(s=><div key={s.week} className="space-y-1"><p>{s.week} · {s.studied}/{s.planned} min · {s.finished}/{s.sessions} sessões</p><progress className="w-full accent-violet-500" aria-label={"Progresso da semana "+s.week} max={s.planned||1} value={s.studied}/></div>)}
 </section>;
}
