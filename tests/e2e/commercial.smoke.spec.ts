import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("anonymous visitor generates and exports a study plan", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Criar cronograma grátis" }).click();
  await expect(page).toHaveURL(/\/cronograma-de-estudos$/);
  await page.getByRole("button", { name: "Gerar cronograma" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("Informe pelo menos");
  await page.getByRole("textbox", { name: "Disciplina 1", exact: true }).fill("Direito Civil");
  await page.getByRole("textbox", { name: "Disciplina 2", exact: true }).fill("Português");
  await page.getByRole("combobox", { name: "Prioridade da disciplina 1" }).selectOption("3");
  await page.getByRole("button", { name: "Gerar cronograma" }).click();
  await expect(page.getByRole("heading", { name: "Seu cronograma semanal" })).toBeVisible();
  await expect(page.getByText("Total: 5h 0min por semana.", { exact: false })).toBeVisible();
  await expect(page.getByText("Descanso", { exact: true })).toHaveCount(2);
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: "Baixar cronograma (.txt)" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("cronograma-varynth.txt");
  const path = await download.path();
  expect(await readFile(path, "utf8")).toContain("Direito Civil");
  await page.getByRole("textbox", { name: "Disciplina 1", exact: true }).fill("Matemática");
  await expect(page.getByRole("heading", { name: "Seu cronograma semanal" })).toHaveCount(0);
});

test("public SEO endpoints and protected dashboard", async ({ page, request }) => {
  for (const route of ["/", "/download", "/cronograma-de-estudos", "/robots.txt", "/sitemap.xml"]) {
    const response = await request.get(route, { maxRedirects: 0 });
    expect(response.status(), route).toBe(200);
  }
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/cronograma-de-estudos");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /dashboard");
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?/);
});

test("mobile layout has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/", "/cronograma-de-estudos"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: "test-results/commercial-" + (route === "/" ? "home" : "planner") + ".png", fullPage: true });
  }
});

test("analytics requires consent and forwards only event names", async ({page})=>{
  const requests:string[]=[];
  await page.route("https://www.googletagmanager.com/**",route=>{requests.push(route.request().url());return route.fulfill({contentType:"application/javascript",body:"/* isolated analytics stub */"});});
  await page.goto("/cronograma-de-estudos");
  await expect(page.getByRole("button",{name:"Permitir métricas",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Não permitir",exact:true}).click();
  await page.reload();
  await expect(page.getByRole("button",{name:"Permitir métricas",exact:true})).toBeVisible();
  expect(requests).toHaveLength(0);
  await page.getByRole("button",{name:"Permitir métricas",exact:true}).click();
  await expect.poll(()=>requests.length).toBeGreaterThan(0);
  await page.getByRole("textbox",{name:"Disciplina 1",exact:true}).fill("PRIVATE_SUBJECT");
  await page.getByRole("button",{name:"Gerar cronograma"}).click();
  const events=await page.evaluate(()=>JSON.stringify((window as Window & {dataLayer?:unknown[]}).dataLayer));
  expect(events).toContain("study_generated");
  expect(events).not.toContain("PRIVATE_SUBJECT");
  await page.getByRole("button",{name:"Desativar métricas"}).click();
  await expect(page.getByRole("button",{name:"Permitir métricas",exact:true})).toBeVisible();
  const count=requests.length;
  await page.reload();
  await expect(page.getByRole("button",{name:"Permitir métricas",exact:true})).toBeVisible();
  expect(requests.length).toBe(count);
});

test("desktop commercial layout and mobile touch targets",async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 for(const [route,name] of [["/","home"],["/cronograma-de-estudos","planner"]]){
  await page.goto(route);
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:"test-results/commercial-desktop-"+name+".png",fullPage:true});
 }
 await page.setViewportSize({width:390,height:844});
 for(const name of ["Remover","+ Adicionar disciplina","Permitir métricas","Não permitir"]){
  const button=page.getByRole("button",{name,exact:true}).first();
  await expect(button).toBeVisible();
  const bounds=await button.boundingBox();
  expect(bounds?.height??0,name).toBeGreaterThanOrEqual(44);
 }
});

test("compact planner works across narrow mobile widths", async ({page})=>{
 for(const width of [320,360,390,430]){
  await page.setViewportSize({width,height:844});
  await page.goto("/cronograma-de-estudos");
  await page.getByRole("textbox",{name:"Disciplina 1",exact:true}).fill("Direito Constitucional");
  await page.getByRole("button",{name:"120 min seg–sex",exact:true}).click();
  await page.getByRole("button",{name:"Gerar cronograma",exact:true}).click();
  await expect(page.getByText("Total: 10h 0min por semana.",{exact:false})).toBeVisible();
  await expect(page.getByRole("heading",{name:"Seu cronograma semanal"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width)).toBe(true);
  for(const name of ["Gerar cronograma","Baixar cronograma (.txt)","Remover"]){
   const bounds=await page.getByRole("button",{name,exact:true}).first().boundingBox();
   expect(bounds?.height??0,name).toBeGreaterThanOrEqual(44);
  }
  await page.screenshot({path:"test-results/commercial-mobile-"+width+".png",fullPage:true});
 }
});
