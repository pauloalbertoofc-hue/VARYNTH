import Link from "next/link";

export default function ChronosSession({subject,minutes}:{subject:string;minutes:number}) {
 return <div className="mt-2 space-y-1">
   <p className="text-xs text-slate-400">Agendamento de {subject} ({minutes} min) temporariamente indisponível: a agenda ainda não possui isolamento por conta.</p>
   <Link href="/modules/chronos" className="text-xs text-violet-300 underline">Consultar Chronos</Link>
 </div>;
}
