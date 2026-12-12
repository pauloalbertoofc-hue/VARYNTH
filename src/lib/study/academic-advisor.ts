import {reviewAnalytics,type ReviewEvent} from "./review-analytics";
export function academicAdvice(events:ReviewEvent[],pending:ReadonlyMap<string,number>,now:number):string{
 const activity=reviewAnalytics(events,now);
 const candidates=activity.subjects.filter(s=>s.total>=5&&s.difficult/s.total>=0.4).sort((a,b)=>b.difficult/b.total-a.difficult/a.total||b.total-a.total).slice(0,3);
 const lines=candidates.map(s=>s.subject+": "+s.difficult+"/"+s.total+" avaliações difíceis ou incorretas."+(pending.has(s.subject)?" Há "+pending.get(s.subject)+" min pendentes no plano salvo. Considere usar parte desse tempo para revisão.":" Considere reservar tempo de revisão dentro da disponibilidade existente."));
 return "Revisões nos últimos 30 dias: "+activity.total+" avaliações em "+activity.days+" dias distintos.\n"+(lines.length?lines.join("\n"):"Não há evidência suficiente para recomendar prioridade adicional por dificuldade.")+"\nAutoavaliações não comprovam domínio. Nenhuma carga foi aumentada.";
}
export function readReviewEvents(raw:string|null):ReviewEvent[]{
 const rows:unknown=JSON.parse(raw??"[]");
 if(!Array.isArray(rows)||rows.length>5000)throw Error("Invalid review history");
 return rows.filter(e=>e&&typeof e.subject==="string"&&e.subject.length<=100&&["again","hard","good","easy"].includes(e.rating)&&Number.isFinite(e.at));
}
