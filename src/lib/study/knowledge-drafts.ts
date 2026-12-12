export type KnowledgeDraft={question:string;answer:string;source:string};
export function knowledgeDrafts(text:string):KnowledgeDraft[]{
 if(text.length>30000)throw Error("Material exceeds limit");
 const result:KnowledgeDraft[]=[];
 const seen=new Set<string>();
 for(const line of text.split(/\r?\n/)){
  const match=line.trim().match(/^(.{2,100}?)\s*(?::| — | = )\s*(.{3,4000})$/);
  if(!match)continue;
  const term=match[1].trim(),answer=match[2].trim();
  if(!term||!answer||seen.has(term.toLowerCase()))continue;
  seen.add(term.toLowerCase());result.push({question:"O que significa "+term+"?",answer,source:line.trim()});
  if(result.length===30)break;
 }
 return result;
}
