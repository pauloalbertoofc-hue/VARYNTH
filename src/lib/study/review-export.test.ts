import assert from "node:assert/strict";
import {reviewCsv} from "./review-export";
import type {ReviewCard} from "./review";
const card:ReviewCard={id:"1",subject:"Direito",question:'O que é "prescrição"?',answer:"Linha 1\nLinha 2",source:"Página 42",stage:0,due:0};
const csv=reviewCsv([card]);
assert.ok(csv.startsWith("\uFEFF"));
assert.ok(csv.includes('"O que é ""prescrição""?"'));
assert.ok(csv.includes('"Linha 1\nLinha 2"'));
assert.ok(csv.includes('"Página 42"'));
for(const value of ["=1+1","+1","-1","@SUM(A1)","  =1","\ttexto"]){
 assert.ok(reviewCsv([{...card,answer:value}]).includes('"\''+value+'"'));
}
assert.equal(reviewCsv([]),'\uFEFF"Disciplina","Pergunta","Resposta","Fonte"');
assert.ok(reviewCsv([{...card,source:undefined}]).endsWith(',""'));
