import assert from "node:assert/strict";
import {historyInsights} from "./history-insights";
const rows=[{week:"2026-11-30",planned:100,studied:40,finished:1,sessions:3},{week:"2026-12-07",planned:200,studied:160,finished:4,sessions:5}];
assert.match(historyInsights(rows,"2026-12-14"),/67%/);
assert.match(historyInsights(rows,"2026-12-14"),/\+40 pontos/);
assert.match(historyInsights(rows,"2026-12-07"),/não há duas/);
assert.match(historyInsights([],"2026-12-14"),/não há duas/);
