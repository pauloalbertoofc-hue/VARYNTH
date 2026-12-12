import assert from "node:assert/strict";
import {studyStorageKey} from "./account-storage";
assert.equal(studyStorageKey(undefined,"plan"),null);
assert.equal(studyStorageKey({id:"  "},"profile"),null);
assert.notEqual(studyStorageKey({id:"a-b"},"plan"),studyStorageKey({id:"a_b"},"plan"));
assert.notEqual(studyStorageKey({id:"a"},"plan"),studyStorageKey({id:"a"},"profile"));
assert.equal(studyStorageKey({id:"a",email:"b@example.com"},"plan"),"varynth:study:plan:v1:a");
console.log("Study storage identity tests passed");
