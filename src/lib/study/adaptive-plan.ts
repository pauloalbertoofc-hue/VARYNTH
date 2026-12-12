import type { Session } from "./weekly-plan";

export function recoverSessions(pending: Session[], capacity: number[]) {
  if(capacity.length!==7 || capacity.some(n=>!Number.isInteger(n)||n<0||n>720)) throw new Error("Disponibilidade inválida");
  if(pending.some(s=>!s.name.trim()||!Number.isInteger(s.minutes)||s.minutes<1||s.minutes>720)) throw new Error("Sessão inválida");
  const remaining=[...capacity];
  const days:Session[][]=capacity.map(()=>[]);
  const unscheduled:Session[]=[];
  for(const session of pending){
    const day=remaining.findIndex(n=>n>=session.minutes);
    if(day<0){unscheduled.push({...session});continue;}
    days[day].push({...session});remaining[day]-=session.minutes;
  }
  return {days,unscheduled,remaining};
}
