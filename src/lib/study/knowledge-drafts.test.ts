import assert from "node:assert/strict";
import {knowledgeDrafts} from "./knowledge-drafts";
const drafts=knowledgeDrafts("Prescrição: perda da pretensão\nTexto sem definição\nPrescrição: duplicado");
assert.equal(drafts.length,1);
assert.equal(drafts[0].answer,"perda da pretensão");
assert.equal(drafts[0].source,"Prescrição: perda da pretensão");
assert.deepEqual(knowledgeDrafts("Texto corrido."),[]);
assert.throws(()=>knowledgeDrafts("a".repeat(30001)));
