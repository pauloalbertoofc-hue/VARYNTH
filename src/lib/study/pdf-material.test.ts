import assert from "node:assert/strict";
import {preparePdfMaterial} from "./pdf-material";
assert.equal(preparePdfMaterial([{page:2,text:"Conceito: definição"}]),"[Página 2]\nConceito: definição");
assert.throws(()=>preparePdfMaterial([{page:1,text:" "}]));
assert.throws(()=>preparePdfMaterial([{page:1,text:"a".repeat(30001)}]));
