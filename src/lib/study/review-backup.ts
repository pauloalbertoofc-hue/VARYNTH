import type {ReviewCard} from "./review";
import type {ReviewEvent} from "./review-analytics";
export type ReviewBackup={format:"varynth-review";version:1;exportedAt:string;cards:ReviewCard[];events:ReviewEvent[]};
export function createReviewBackup(cards:ReviewCard[],events:ReviewEvent[],now=Date.now()):string{
 if(cards.length>1000||events.length>5000)throw Error("Limite de backup excedido.");
 const backup:ReviewBackup={format:"varynth-review",version:1,exportedAt:new Date(now).toISOString(),cards:cards.map(c=>({id:c.id,subject:c.subject,question:c.question,answer:c.answer,stage:c.stage,due:c.due,source:c.source})),events:events.map(e=>({subject:e.subject,rating:e.rating,at:e.at}))};
 return JSON.stringify(backup,null,2);
}
