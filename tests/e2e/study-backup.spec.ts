import {test,expect} from "@playwright/test";
import {encode} from "next-auth/jwt";
import {readFile} from "node:fs/promises";
test("backup download and repeated restoration preserve one card",async({page,context,baseURL})=>{
 const secret=process.env.NEXTAUTH_SECRET;
 if(!secret)throw Error("Test session secret required");
 const token=await encode({secret,token:{sub:"backup-test",role:"admin"}});
 await context.addCookies([{name:"next-auth.session-token",value:token,url:baseURL??"http://127.0.0.1:3000"}]);
 await page.route("**/api/auth/session",route=>route.fulfill({json:{user:{id:"backup-test",role:"admin"},expires:new Date(Date.now()+3600000).toISOString()}}));
 await page.goto("/study");
 await expect(page).toHaveURL(/\/study\/?$/);
 await expect(page.getByRole("heading",{name:"Athena Review — Flashcards"})).toBeVisible();
 const form=page.locator("form").filter({has:page.getByRole("button",{name:"Criar cartão",exact:true})});
 await form.getByLabel("Disciplina",{exact:true}).fill("Direito");
 await form.getByLabel("Pergunta",{exact:true}).fill("Pergunta de backup");
 await form.getByLabel("Resposta",{exact:true}).fill("Resposta de backup");
 await form.getByRole("button",{name:"Criar cartão"}).click();
 await expect(page.getByText("1 de 1 cartões",{exact:true})).toBeVisible();
 const pending=page.waitForEvent("download");
 await page.getByRole("button",{name:"Baixar backup completo (.json)"}).click();
 const download=await pending;
 const data=await readFile(await download.path());
 expect(JSON.parse(data.toString()).cards).toHaveLength(1);
 page.on("dialog",dialog=>dialog.accept());
 for(let i=0;i<2;i++){
  await page.getByLabel("Selecionar backup JSON").setInputFiles({name:"backup.json",mimeType:"application/json",buffer:data});
  await expect(page.getByText("Identificadores coincidentes: 1",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Confirmar restauração"}).click();
  await expect(page.getByText("Backup restaurado neste navegador.",{exact:true})).toBeVisible();
  await expect(page.getByText("1 de 1 cartões",{exact:true})).toBeVisible();
 }
 await page.reload();
 await expect(page.getByText("1 de 1 cartões",{exact:true})).toBeVisible();
});

test("account change clears visible review data without deleting original cards",async({page,context,baseURL})=>{
 const secret=process.env.NEXTAUTH_SECRET;
 if(!secret)throw Error("Test session secret required");
 const token=await encode({secret,token:{sub:"isolation-a",role:"admin"}});
 await context.addCookies([{name:"next-auth.session-token",value:token,url:baseURL??"http://127.0.0.1:3000"}]);
 let account="isolation-a";
 await page.route("**/api/auth/session",route=>route.fulfill({json:{user:{id:account,role:"admin"},expires:new Date(Date.now()+3600000).toISOString()}}));
 await page.goto("/study");
 const form=page.locator("form").filter({has:page.getByRole("button",{name:"Criar cartão",exact:true})});
 await form.getByLabel("Disciplina",{exact:true}).fill("Direito");
 await form.getByLabel("Pergunta",{exact:true}).fill("PRIVATE_ACCOUNT_A");
 await form.getByLabel("Resposta",{exact:true}).fill("Resposta privada");
 await form.getByRole("button",{name:"Criar cartão"}).click();
 await expect(page.getByText("1 de 1 cartões",{exact:true})).toBeVisible();
 const stored=await page.evaluate(()=>Object.entries(localStorage).find(([k,v])=>k.endsWith(":review")&&v.includes("PRIVATE_ACCOUNT_A"))?.[0]);
 expect(stored).toBeTruthy();
 account="isolation-b";
 await page.evaluate(()=>window.dispatchEvent(new Event("focus")));
 await expect(page.getByText("Sessão não confirmada. Recarregue a página para continuar.",{exact:true})).toBeVisible();
 await expect(page.getByText("PRIVATE_ACCOUNT_A",{exact:true})).toHaveCount(0);
 expect(await page.evaluate(k=>localStorage.getItem(k!),stored)).toContain("PRIVATE_ACCOUNT_A");
});
