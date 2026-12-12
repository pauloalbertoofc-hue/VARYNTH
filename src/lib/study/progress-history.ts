import {studyProgress} from "./progress";
import type {Session} from "./weekly-plan";
export type WeekSnapshot={week:string;planned:number;studied:number;finished:number;sessions:number};
export function weekKey(date:Date){
 const d=new Date(date.getFullYear(),date.getMonth(),date.getDate());
 d.setDate(d.getDate()-(d.getDay()+6)%7);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
export function recordWeek(history:WeekSnapshot[],week:string,plan:Session[][],completed:string[]):WeekSnapshot[]{
 const {planned,studied,finished,sessions}=studyProgress(plan,completed);
 return [...history.filter(s=>s.week!==week),{week,planned,studied,finished,sessions}].sort((a,b)=>a.week.localeCompare(b.week)).slice(-52);
}
export function readHistory(raw:string|null):WeekSnapshot[]{
 if(!raw)return [];
 const rows=JSON.parse(raw);
 if(!Array.isArray(rows)||rows.length>52||!rows.every(s=>s&&typeof s.week==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s.week)&&[s.planned,s.studied,s.finished,s.sessions].every(n=>Number.isInteger(n)&&n>=0)&&s.studied<=s.planned&&s.finished<=s.sessions))throw Error("Invalid history");
 return rows;
}
