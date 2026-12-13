import type {ReviewCard} from "./review";
function cell(value:string):string{
 // Prevent spreadsheet formula interpretation, including leading whitespace.
 const safe=/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(value)?"'"+value:value;
 return '"'+safe.replace(/"/g,'""')+'"';
}
export function reviewCsv(cards:ReviewCard[]):string{
 return "\uFEFF"+[["Disciplina","Pergunta","Resposta","Fonte"],...cards.map(c=>[c.subject,c.question,c.answer,c.source??""])].map(row=>row.map(cell).join(",")).join("\r\n");
}
