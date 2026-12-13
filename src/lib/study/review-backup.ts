import type {ReviewCard} from "./review";
import type {ReviewEvent} from "./review-analytics";
export type ReviewBackup={format:"varynth-review";version:1;exportedAt:string;cards:ReviewCard[];events:ReviewEvent[]};
export function createReviewBackup(cards:ReviewCard[],events:ReviewEvent[],now=Date.now()):string{
 if(cards.length>1000||events.length>5000)throw Error("Limite de backup excedido.");
 const backup:ReviewBackup={format:"varynth-review",version:1,exportedAt:new Date(now).toISOString(),cards:cards.map(c=>({id:c.id,subject:c.subject,question:c.question,answer:c.answer,stage:c.stage,due:c.due,source:c.source})),events:events.map(e=>({subject:e.subject,rating:e.rating,at:e.at}))};
 return JSON.stringify(backup,null,2);
}

export function parseReviewBackup(raw:string):ReviewBackup{
 if(raw.length>15000000)throw Error("Backup acima do limite.");
 const b=JSON.parse(raw);
 const validText=(v:unknown,max:number)=>typeof v==="string"&&v.trim().length>0&&v.length<=max;
 const validTime=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>=0&&v<=8640000000000000;
 if(!b||b.format!=="varynth-review"||b.version!==1||typeof b.exportedAt!=="string"||!Number.isFinite(Date.parse(b.exportedAt))||!Array.isArray(b.cards)||b.cards.length>1000||!Array.isArray(b.events)||b.events.length>5000)throw Error("Formato de backup inválido.");
 const ids=new Set<string>();
 const cards:ReviewCard[]=b.cards.map((c:ReviewCard)=>{
  if(!c||!validText(c.id,128)||ids.has(c.id)||!validText(c.subject,100)||!validText(c.question,1000)||!validText(c.answer,4000)||!Number.isInteger(c.stage)||c.stage<0||c.stage>5||!validTime(c.due)||(c.source!==undefined&&(typeof c.source!=="string"||c.source.length>4500)))throw Error("Cartão inválido ou duplicado.");
  ids.add(c.id);
  return {id:c.id,subject:c.subject,question:c.question,answer:c.answer,stage:c.stage,due:c.due,source:c.source};
 });
 const events:ReviewEvent[]=b.events.map((e:ReviewEvent)=>{
  if(!e||!validText(e.subject,100)||!["again","hard","good","easy"].includes(e.rating)||!validTime(e.at))throw Error("Histórico inválido.");
  return {subject:e.subject,rating:e.rating,at:e.at};
 });
 return {format:"varynth-review",version:1,exportedAt:b.exportedAt,cards,events};
}

export function previewReviewMerge(existing:ReviewCard[],backup:ReviewBackup){
 const ids=new Set(existing.map(c=>c.id));
 const additions=backup.cards.filter(c=>!ids.has(c.id));
 const conflicts=backup.cards.length-additions.length;
 const total=existing.length+additions.length;
 return {additions,conflicts,total,canApply:total<=1000};
}
export function mergeReviewCards(existing:ReviewCard[],backup:ReviewBackup):ReviewCard[]{
 const preview=previewReviewMerge(existing,backup);
 if(!preview.canApply)throw Error("A coleção excederia o limite de 1.000 cartões.");
 return [...existing,...preview.additions];
}

export function mergeReviewEvents(existing:ReviewEvent[],backup:ReviewBackup):ReviewEvent[]{
 const identity=(e:ReviewEvent)=>JSON.stringify([e.subject,e.rating,e.at]);
 const counts=new Map<string,number>();
 for(const e of existing){const k=identity(e);counts.set(k,(counts.get(k)??0)+1);}
 const additions:ReviewEvent[]=[];
 for(const e of backup.events){const k=identity(e);const count=counts.get(k)??0;if(count>0)counts.set(k,count-1);else additions.push(e);}
 return [...existing,...additions].sort((a,b)=>a.at-b.at).slice(-5000);
}
