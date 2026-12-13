export type ReviewCard={id:string;subject:string;question:string;answer:string;stage:number;due:number;source?:string};
export type ReviewRating="again"|"hard"|"good"|"easy";
const intervals=[1,3,7,14,30,60];
export function reviewCard(card:ReviewCard,rating:ReviewRating,now:number):ReviewCard{
 if(!Number.isFinite(now)||!Number.isInteger(card.stage)||card.stage<0||card.stage>=intervals.length)throw Error("Invalid review");
 const stage=rating==="again"?0:rating==="hard"?Math.max(0,card.stage-1):Math.min(intervals.length-1,card.stage+(rating==="easy"?2:1));
 const minutes=rating==="again"?10:intervals[stage]*1440;
 return {...card,stage,due:now+minutes*60000};
}
export function dueCards(cards:ReviewCard[],now:number){return cards.filter(c=>c.due<=now).sort((a,b)=>a.due-b.due);}
