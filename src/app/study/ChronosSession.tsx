"use client";
export default function ChronosSession({subject,minutes}:{subject:string;minutes:number}) {
 return <p className="mt-2 text-xs text-slate-400" title={subject+" · "+minutes+" min"}>Agendamento no Chronos temporariamente indisponível durante a revisão de privacidade.</p>;
}
