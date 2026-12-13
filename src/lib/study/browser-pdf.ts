import {preparePdfMaterial} from "./pdf-material";
export async function readBrowserPdf(file:File,start:number,end:number):Promise<string>{
 if(!/\.pdf$/i.test(file.name)||file.size>10*1024*1024||file.size===0)throw Error("Escolha um PDF de até 10 MB.");
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<1||end<start||end-start>=100)throw Error("Selecione até 100 páginas válidas.");
 const pdfjs=await import("pdfjs-dist");
 pdfjs.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/build/pdf.worker.min.mjs",import.meta.url).toString();
 const task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false});
 try{
  const doc=await task.promise;
  if(end>doc.numPages)throw Error("O PDF possui "+doc.numPages+" páginas.");
  const pages=[];
  let length=0;
  for(let page=start;page<=end;page++){
   const p=await doc.getPage(page);
   const content=await p.getTextContent();
   const text=content.items.map(item=>"str" in item?item.str+(item.hasEOL?"\n":" "):"").join("");
   length+=text.length;
   if(length>30000)throw Error("Selecione um trecho de até 30 mil caracteres.");
   pages.push({page,text});
   p.cleanup();
  }
  return preparePdfMaterial(pages);
 }finally{await task.destroy();}
}
