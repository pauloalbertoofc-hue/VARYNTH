export type KnowledgeDraft={question:string;answer:string;source:string;page?:number};
export function knowledgeDrafts(text:string):KnowledgeDraft[]{
 if(text.length>30000)throw Error("Material exceeds limit");
 const result:KnowledgeDraft[]=[];
 const seen=new Set<string>();
 let page:number|undefined;
 for(const line of text.split(/\r?\n/)){
  const marker=line.trim().match(/^\[Página (\d+)\]$/);
  if(marker){const n=Number(marker[1]);page=Number.isSafeInteger(n)&&n>0?n:undefined;continue;}
  const match=line.trim().match(/^(.{2,100}?)\s*(?::| — | = )\s*(.{3,4000})$/);
  if(!match)continue;
  const term=match[1].trim(),answer=match[2].trim();
  if(!term||!answer||seen.has(term.toLowerCase()))continue;
  seen.add(term.toLowerCase());result.push({question:"O que significa "+term+"?",answer,source:line.trim(),...(page!==undefined?{page}:{})});
  if(result.length===30)break;
 }
 return result;
}
