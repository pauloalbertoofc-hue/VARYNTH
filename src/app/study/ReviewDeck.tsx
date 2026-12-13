"use client";
import {useEffect,useState} from "react";
import {getSession} from "next-auth/react";
import {studyStorageKey} from "@/lib/study/account-storage";
import {knowledgeDrafts,type KnowledgeDraft} from "@/lib/study/knowledge-drafts";
import {reviewAnalytics,type ReviewEvent} from "@/lib/study/review-analytics";
import {dueCards,reviewCard,type ReviewCard,type ReviewRating} from "@/lib/study/review";
export default function ReviewDeck(){
 const [key,setKey]=useState<string|null>(null);
 const [cards,setCards]=useState<ReviewCard[]>([]);
 const [events,setEvents]=useState<ReviewEvent[]>([]);
 const [subject,setSubject]=useState("");const [question,setQuestion]=useState("");const [answer,setAnswer]=useState("");
 const [editing,setEditing]=useState<string|null>(null);const [notice,setNotice]=useState("");
 useEffect(()=>{let active=true;getSession().then(s=>{if(!active)return;const base=studyStorageKey(s?.user as {id?:string;email?:string}|undefined,"plan");if(!base){setNotice("Entre na sua conta para criar cartões.");return;}const k=base+":review";try{const raw=localStorage.getItem(k);const rows=raw?JSON.parse(raw):[];if(!Array.isArray(rows)||rows.length>1000||!rows.every(c=>c&&typeof c.id==="string"&&typeof c.subject==="string"&&typeof c.question==="string"&&typeof c.answer==="string"&&Number.isInteger(c.stage)&&c.stage>=0&&c.stage<=5&&Number.isFinite(c.due)))throw Error("invalid");setCards(rows);setKey(k);try{const h=JSON.parse(localStorage.getItem(k+":events")??"[]");if(Array.isArray(h))setEvents(h.filter(e=>e&&typeof e.subject==="string"&&["again","hard","good","easy"].includes(e.rating)&&Number.isFinite(e.at)).slice(-5000));}catch{/* History is optional. */}}catch{setNotice("Não foi possível recuperar os cartões.");}}).catch(()=>{if(active)setNotice("Não foi possível identificar a conta.");});return()=>{active=false;};},[]);
 async function persist(next:ReviewCard[]){
 try{const s=await getSession();const base=studyStorageKey(s?.user as {id?:string;email?:string}|undefined,"plan");if(!key||!base||base+":review"!==key){setKey(null);setCards([]);setEvents([]);setNotice("Sessão alterada. Recarregue a página.");return false;}localStorage.setItem(key,JSON.stringify(next));setCards(next);setNotice("Cartões salvos neste navegador.");return true;}catch{setNotice("Não foi possível salvar.");return false;}
 }
 const [revealed,setRevealed]=useState<string|null>(null);
 const [busy,setBusy]=useState(false);
 const [now,setNow]=useState(()=>Date.now());
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),30000);return()=>clearInterval(timer);},[]);
 const [search,setSearch]=useState("");
 const [discipline,setDiscipline]=useState("");
 const [status,setStatus]=useState("all");
 const subjects=[...new Set(cards.map(c=>c.subject))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
 const normalize=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const visible=cards.filter(c=>(!discipline||c.subject===discipline)&&(status==="all"||(status==="due"?c.due<=now:c.due>now))&&normalize(c.subject+" "+c.question+" "+c.answer).includes(normalize(search.trim())));
 const queue=dueCards(cards,now);
 const nextDue=cards.filter(c=>c.due>now).reduce((n,c)=>Math.min(n,c.due),Infinity);
 const current=queue[0];
 const analytics=reviewAnalytics(events,now);
 async function rate(rating:ReviewRating){
  if(!current||busy||revealed!==current.id)return;
  setBusy(true);
  try{const updated=reviewCard(current,rating,Date.now());if(await persist(cards.map(c=>c.id===updated.id?updated:c))){const at=Date.now();const next=[...events,{subject:current.subject,rating,at}].slice(-5000);try{localStorage.setItem(key+":events",JSON.stringify(next));setEvents(next);}catch{setNotice("Revisão salva, mas o histórico não pôde ser registrado.");}setRevealed(null);setNow(at);}}finally{setBusy(false);}
 }
 const [material,setMaterial]=useState("");
 const [materialName,setMaterialName]=useState("");
 const [drafts,setDrafts]=useState<KnowledgeDraft[]>([]);
 const field="w-full rounded-lg border border-white/20 bg-[#111527] p-3";
 return <section className="space-y-4 rounded-xl border border-white/10 bg-[#15182a] p-5">
 <h2 className="text-xl font-bold">Athena Review — Flashcards</h2>
 <p className="text-sm">Crie cartões de pergunta e resposta por disciplina. Armazenamento local.</p>
 {notice&&<p role="status">{notice}</p>}
 {key&&<><section className="space-y-2 rounded-xl border border-white/10 p-4"><h3 className="font-bold">Atividade nos últimos 30 dias</h3><p>{analytics.total} avaliações em {analytics.days} dias distintos.</p>{analytics.subjects.map(s=><p key={s.subject}>{s.subject}: {s.difficult} de {s.total} avaliações difíceis ou incorretas{s.total<5?" — amostra pequena":""}</p>)}<p className="text-sm text-slate-300">Autoavaliações de recordação, não medidas de domínio acadêmico.</p></section><section className="space-y-3 rounded-xl border border-violet-400/30 p-4"><h3 className="font-bold">Revisões disponíveis: {queue.length}</h3>{current?<><p className="text-violet-300">{current.subject}</p><p className="break-words">{current.question}</p>{revealed===current.id?<><p className="whitespace-pre-wrap break-words">{current.answer}</p><div className="flex flex-wrap gap-2">{([["again","Errei"],["hard","Difícil"],["good","Bom"],["easy","Fácil"]] as const).map(([rating,label])=><button key={rating} type="button" disabled={busy} className="min-h-11 rounded-lg border px-3" onClick={()=>void rate(rating)}>{label}</button>)}</div></>:<button type="button" className="min-h-11 rounded-lg bg-violet-600 px-4" onClick={()=>setRevealed(current.id)}>Revelar resposta</button>}</>:<p>Nenhum cartão disponível agora. Crie cartões ou retorne na próxima revisão.</p>}</section><section className="space-y-3 rounded-xl border border-white/10 p-4"><h3 className="font-bold">Extrair cartões de anotações</h3><p> Cole definições no formato Conceito: definição. Confira cada sugestão antes de salvar.</p><label className="block">Importar TXT ou Markdown<input type="file" accept=".txt,.md,.markdown,text/plain,text/markdown" className={field} onChange={async e=>{const file=e.target.files?.[0];e.target.value="";if(!file)return;if(!/\.(txt|md|markdown)$/i.test(file.name)||file.size>120000){setNotice("Escolha um TXT ou Markdown de até 120 KB.");return;}try{const value=await file.text();if(value.length>30000||value.includes(String.fromCharCode(0))){setNotice("Arquivo inválido ou acima de 30 mil caracteres.");return;}setMaterial(value);setMaterialName(file.name);setDrafts([]);setNotice("Material importado. Confira o texto antes de extrair.");}catch{setNotice("Não foi possível ler o arquivo.");}}}/></label>{materialName&&<p className="text-sm">Arquivo: {materialName}</p>}<textarea aria-label="Material de estudo" className={field} maxLength={30000} value={material} onChange={e=>{setMaterial(e.target.value);setMaterialName("");setDrafts([]);}}/><button type="button" className="min-h-11 rounded-lg border px-3" onClick={()=>{const next=knowledgeDrafts(material);setDrafts(next);setNotice(next.length?next.length+" sugestões encontradas.":"Nenhuma definição estruturada encontrada.");}}>Extrair sugestões</button>{drafts.map((d,i)=><article key={i} className="break-words rounded-lg border p-3"><p>{d.question}</p><p>{d.answer}</p><p className="text-sm">Fonte: {d.source}</p><button type="button" disabled={busy||editing!==null} className="min-h-11 px-3" onClick={()=>{setQuestion(d.question);setAnswer(d.answer);setNotice("Sugestão copiada ao formulário. Informe a disciplina e confira antes de salvar.");}}>Usar no formulário</button></article>)}</section><form className="space-y-3" onSubmit={async e=>{e.preventDefault();if(busy||!subject.trim()||!question.trim()||!answer.trim()||(!editing&&cards.length>=1000))return;const card={id:editing??crypto.randomUUID(),subject:subject.trim(),question:question.trim(),answer:answer.trim(),stage:0,due:Date.now()};if(await persist(editing?cards.map(c=>c.id===editing?card:c):[...cards,card])){setEditing(null);setQuestion("");setAnswer("");}}}>
 <label className="block">Disciplina<input className={field} required maxLength={100} value={subject} onChange={e=>setSubject(e.target.value)}/></label>
 <label className="block">Pergunta<textarea className={field} required maxLength={1000} value={question} onChange={e=>setQuestion(e.target.value)}/></label>
 <label className="block">Resposta<textarea className={field} required maxLength={4000} value={answer} onChange={e=>setAnswer(e.target.value)}/></label>
 <button className="min-h-11 rounded-lg bg-violet-600 px-4" type="submit">{editing?"Salvar edição":"Criar cartão"}</button>
 {editing&&<button type="button" onClick={()=>{setEditing(null);setQuestion("");setAnswer("");}}>Cancelar edição</button>}
 </form><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[["Cartões",cards.length],["Disciplinas",subjects.length],["Disponíveis",queue.length],["Agendados",cards.length-queue.length]].map(([label,value])=><div key={label} className="rounded-lg border border-white/10 p-3"><p className="text-sm">{label}</p><p className="text-xl font-bold">{value}</p></div>)}</div>{Number.isFinite(nextDue)&&<p>Próxima revisão agendada: {new Date(nextDue).toLocaleString("pt-BR")}</p>}<label className="block">Pesquisar cartões<input className={field} value={search} onChange={e=>setSearch(e.target.value)}/></label><label className="block">Filtrar disciplina<select className={field} value={discipline} onChange={e=>setDiscipline(e.target.value)}><option value="">Todas</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label><label className="block">Situação<select className={field} value={status} onChange={e=>setStatus(e.target.value)}><option value="all">Todos</option><option value="due">Disponíveis</option><option value="scheduled">Agendados</option></select></label><p>{visible.length} de {cards.length} cartões</p>{!visible.length&&<p>Nenhum cartão encontrado.</p>}
 {visible.map(c=><article key={c.id} className="break-words rounded-lg border border-white/10 p-3"><p className="text-violet-300">{c.subject}</p><p>{c.question}</p><p className="text-sm text-slate-300">{c.due<=now?"Disponível para revisão":"Próxima revisão: "+new Date(c.due).toLocaleString("pt-BR")}</p><button type="button" className="min-h-11 px-3" onClick={()=>{setEditing(c.id);setSubject(c.subject);setQuestion(c.question);setAnswer(c.answer);}}>Editar</button><button type="button" className="min-h-11 px-3" onClick={()=>{if(!busy&&window.confirm("Excluir este cartão?"))void persist(cards.filter(x=>x.id!==c.id));}}>Excluir</button></article>)}</>}
 </section>;
}
