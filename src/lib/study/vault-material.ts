export type VaultStudyMaterial={title:string;author?:string;text:string};
export function prepareVaultExcerpt(material:VaultStudyMaterial,start:number,end:number){
 const title=material.title.trim();
 if(!title||title.length>500||typeof material.text!=="string")throw Error("Material inválido.");
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<=start||end>material.text.length||end-start>30000)throw Error("Selecione um trecho de até 30 mil caracteres.");
 const text=material.text.slice(start,end);
 if(!text.trim())throw Error("Trecho vazio.");
 const source=[title,material.author?.trim().slice(0,300),"Trecho de texto: "+(start+1)+"–"+end].filter(Boolean).join(" — ");
 return {text,source};
}
