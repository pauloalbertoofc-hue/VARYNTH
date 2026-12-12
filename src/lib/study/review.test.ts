import assert from "node:assert/strict";
import {reviewCard,dueCards,type ReviewCard} from "./review";
const c:ReviewCard={id:"1",subject:"Direito",question:"Q",answer:"A",stage:0,due:0};
assert.equal(reviewCard(c,"again",0).due,600000);
assert.equal(reviewCard(c,"good",0).due,3*86400000);
assert.equal(reviewCard(c,"easy",0).stage,2);
assert.equal(reviewCard({...c,stage:5},"easy",0).stage,5);
assert.deepEqual(dueCards([c,{...c,id:"2",due:10}],0),[c]);
assert.equal(c.stage,0);
