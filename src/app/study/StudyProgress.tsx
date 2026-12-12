import {studyProgress} from "@/lib/study/progress";
import type {Session} from "@/lib/study/weekly-plan";
export default function StudyProgress({plan,completed}:{plan:Session[][];completed:string[]}){
 const p=studyProgress(plan,completed);
 return <section className="space-y-4 rounded-xl border border-white/10 bg-[#15182a] p-5">
 <h3 className="text-xl font-bold">Acompanhamento acadêmico</h3>
 <p>{p.percent}% do tempo planejado concluído · {p.finished}/{p.sessions} sessões</p>
 <progress className="w-full accent-violet-500" aria-label="Progresso geral" max={100} value={p.percent}/>
 <p>{p.studied} min concluídos · {p.planned-p.studied} min pendentes</p>
 {p.subjects.map(s=><div key={s.name} className="space-y-1"><p className="break-words">{s.name} · {s.completed}/{s.planned} min</p><progress className="w-full accent-violet-500" aria-label={"Progresso de "+s.name} max={s.planned} value={s.completed}/></div>)}
 <p className="text-sm text-slate-300">{p.percent===100?"Plano concluído. Reserve tempo para revisão.":p.subjects.length?"Confira primeiro as disciplinas com mais minutos pendentes. Ajuste conforme suas prioridades.":"Nenhuma sessão planejada."}</p>
 </section>;
}
