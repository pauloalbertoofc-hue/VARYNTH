import type {Session} from "./weekly-plan";
export function studyProgress(plan:Session[][],completed:string[]){
 const done=new Set(completed);
 const subjects=new Map<string,{name:string;planned:number;completed:number}>();
 let planned=0,studied=0,sessions=0,finished=0;
 plan.forEach((day,i)=>day.forEach((s,j)=>{
  const row=subjects.get(s.name)??{name:s.name,planned:0,completed:0};
  row.planned+=s.minutes;planned+=s.minutes;sessions++;
  if(done.has(i+":"+j)){row.completed+=s.minutes;studied+=s.minutes;finished++;}
  subjects.set(s.name,row);
 }));
 return {planned,studied,sessions,finished,percent:planned?Math.round(studied/planned*100):0,subjects:[...subjects.values()].sort((a,b)=>(b.planned-b.completed)-(a.planned-a.completed))};
}
