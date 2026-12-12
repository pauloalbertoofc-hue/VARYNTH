import type {ReviewRating} from "./review";
export type ReviewEvent={subject:string;rating:ReviewRating;at:number};
export function reviewAnalytics(events:ReviewEvent[],now:number){
 const recent=events.filter(e=>e.at<=now&&e.at>=now-30*86400000);
 const subjects=new Map<string,{subject:string;total:number;difficult:number}>();
 for(const e of recent){const row=subjects.get(e.subject)??{subject:e.subject,total:0,difficult:0};row.total++;if(e.rating==="again"||e.rating==="hard")row.difficult++;subjects.set(e.subject,row);}
 return {total:recent.length,days:new Set(recent.map(e=>new Date(e.at).toDateString())).size,subjects:[...subjects.values()].sort((a,b)=>b.difficult-a.difficult)};
}
