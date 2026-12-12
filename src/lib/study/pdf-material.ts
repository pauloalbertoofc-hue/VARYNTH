export type PdfMaterialPage={page:number;text:string};
export function preparePdfMaterial(pages:PdfMaterialPage[]):string{
 if(pages.length>100)throw Error("Limite de 100 páginas.");
 const text=pages.map(p=>{if(!Number.isInteger(p.page)||p.page<1||typeof p.text!=="string")throw Error("Página inválida.");return "[Página "+p.page+"]\n"+p.text;}).join("\n\n");
 if(!pages.some(p=>p.text.trim()))throw Error("PDF sem texto selecionável.");
 if(text.length>30000)throw Error("Selecione um trecho de até 30 mil caracteres.");
 return text;
}
