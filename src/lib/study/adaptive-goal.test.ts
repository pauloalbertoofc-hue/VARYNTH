import assert from "node:assert/strict";
import {suggestWeeklyGoal} from "./adaptive-goal";
const rows=[{week:"2026-11-30",planned:300,studied:120,finished:4,sessions:10},{week:"2026-12-07",planned:300,studied:180,finished:6,sessions:10}];
assert.equal(suggestWeeklyGoal(rows,"2026-12-14",[60,60,60,60,60,0,0]).minutes,150);
assert.equal(suggestWeeklyGoal(rows,"2026-12-14",[30,0,0,0,0,0,0]).minutes,30);
assert.equal(suggestWeeklyGoal([],"2026-12-14",[0,0,0,0,0,0,0]).minutes,0);
assert.throws(()=>suggestWeeklyGoal(rows,"2026-12-14",[-1]));
