import assert from "node:assert/strict";
import {reviewAnalytics} from "./review-analytics";
const now=40*86400000;
const result=reviewAnalytics([{subject:"Civil",rating:"hard",at:now},{subject:"Civil",rating:"good",at:now},{subject:"Civil",rating:"again",at:0},{subject:"Civil",rating:"easy",at:now+1}],now);
assert.equal(result.total,2);assert.equal(result.days,1);assert.equal(result.subjects[0].difficult,1);
