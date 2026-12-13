import assert from "node:assert/strict";
import {knowledgeDrafts} from "./knowledge-drafts";
const drafts=knowledgeDrafts("Prescrição: perda da pretensão\nTexto sem definição\nPrescrição: duplicado");
assert.equal(drafts.length,1);
assert.equal(drafts[0].answer,"perda da pretensão");
assert.equal(drafts[0].source,"Prescrição: perda da pretensão");
assert.deepEqual(knowledgeDrafts("Texto corrido."),[]);
assert.throws(()=>knowledgeDrafts("a".repeat(30001)));

const paged=knowledgeDrafts("Introdução: texto inicial\n[Página 12]\nJurisdição: função estatal\n[Página 15]\nCompetência: limite da jurisdição\n[Página 0]\nProcesso: relação jurídica");
assert.deepEqual(paged.map(d=>d.page),[undefined,12,15,undefined]);
assert.equal(paged[1].source,"Jurisdição: função estatal");
assert.equal(paged[2].answer,"limite da jurisdição");
assert.deepEqual(knowledgeDrafts("[Página 1]\n[Página 2]"),[]);
assert.equal(knowledgeDrafts(Array.from({length:35},(_,i)=>"Termo "+i+": definição").join("\n")).length,30);
