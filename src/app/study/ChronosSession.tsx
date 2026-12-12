"use client";
import {useState} from "react";
import {useVarynthStore} from "@/lib/store/useVarynthStore";
import Link from "next/link";

export default function ChronosSession({subject,minutes}:{subject:string;minutes:number}) {
 const {isLoaded,chronosEvents,addChronosEvent}=useVarynthStore();
 const [date,setDate]=useState("");
 const [time,setTime]=useState("");
 const [message,setMessage]=useState("");
 const [open,setOpen]=useState(false);
 function schedule(){
   if(!isLoaded||!date||!time)return;
   const title="Estudo: "+subject;
   if(chronosEvents.some(e=>e.date===date&&e.startTime===time)){
     setMessage("Já existe um compromisso nesse horário. Escolha outro.");return;
   }
   try{
     addChronosEvent({title,date,startTime:time,type:"prazo",notes:"Sessão VARYNTH Study · "+minutes+" minutos planejados",completed:false});
     setMessage("Sessão adicionada ao Chronos.");
   }catch{setMessage("Não foi possível adicionar a sessão.");}
 }
 return <div className="mt-2 space-y-2">
   <button type="button" className="text-xs text-violet-300 underline" onClick={()=>setOpen(v=>!v)}>{open?"Fechar agendamento":"Agendar no Chronos"}</button>
   {open&&<div className="space-y-2">
     <label className="block text-xs">Data<input type="date" className="block w-full rounded bg-[#111527] p-2" value={date} onChange={e=>setDate(e.target.value)}/></label>
     <label className="block text-xs">Horário<input type="time" className="block w-full rounded bg-[#111527] p-2" value={time} onChange={e=>setTime(e.target.value)}/></label>
     <button type="button" disabled={!isLoaded||!date||!time} onClick={schedule} className="rounded bg-violet-600 px-3 py-2 text-xs disabled:opacity-50">Confirmar agendamento</button>
     <p className="text-xs text-slate-400">A agenda atual é local e compartilhada no navegador. A verificação detecta apenas horários iniciais iguais.</p>
     {message&&<p role="status" className="text-xs">{message} <Link href="/modules/chronos" className="underline">Abrir Chronos</Link></p>}
   </div>}
 </div>;
}
