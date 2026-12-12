import assert from "node:assert/strict";
import {academicAdvice,readReviewEvents} from "./academic-advisor";
import type {ReviewEvent} from "./review-analytics";
const events:ReviewEvent[]=Array.from({length:5},(_,i)=>({subject:"Civil",rating:i<2?"hard":"good",at:100}));
assert.match(academicAdvice(events,new Map([["Civil",30]]),100),/30 min pendentes/);
assert.match(academicAdvice(events.slice(0,4),new Map(),100),/Não há evidência suficiente/);
assert.equal(readReviewEvents(JSON.stringify(events)).length,5);
assert.throws(()=>readReviewEvents("{}"));
