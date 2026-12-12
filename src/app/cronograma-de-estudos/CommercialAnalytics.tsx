"use client";
import {useEffect,useState} from "react";
import Script from "next/script";
const id=process.env.NEXT_PUBLIC_VARYNTH_GA_ID||"";
const valid=/^G-[A-Z0-9]+$/.test(id);
const allowed=new Set(["study_view","study_generated","study_export_clicked","platform_clicked"]);
type AnalyticsWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void};
export default function CommercialAnalytics(){
 const [consent,setConsent]=useState(false);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{setConsent(localStorage.getItem("varynth:analytics-consent")==="yes");}catch{}setReady(true);},[]);
 useEffect(()=>{
  if(!valid||!consent)return;
  Reflect.set(window,"ga-disable-"+id,false);
  const w=window as AnalyticsWindow;
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){w.dataLayer?.push(arguments);};
  w.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("js",new Date());
  w.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+"/cronograma-de-estudos",page_referrer:"",page_title:"VARYNTH Study"});
  w.gtag("event","study_view");
  const listener=(e:Event)=>{const name=(e as CustomEvent).detail?.event;if(allowed.has(name)&&name!=="study_view")w.gtag?.("event",name);};
  window.addEventListener("varynth:commercial",listener);
  return ()=>window.removeEventListener("varynth:commercial",listener);
 },[consent]);
 if(!valid||!ready)return null;
 function choose(value:boolean){
  try{localStorage.setItem("varynth:analytics-consent",value?"yes":"no");}catch{}
  if(!value&&consent){Reflect.set(window,"ga-disable-"+id,true);setConsent(false);
   for(const cookie of document.cookie.split(";")){
    const name=cookie.split("=")[0].trim();
    if(name==="_ga"||name.startsWith("_ga_")){
     document.cookie=name+"=; Max-Age=0; Path=/";
     document.cookie=name+"=; Max-Age=0; Path=/; Domain="+location.hostname;
    }
   }
   location.reload();return;}
  setConsent(value);
 }
 return <aside className="mt-6 rounded-xl border border-white/10 p-4 text-sm text-slate-300">
 {consent&&<Script src={"https://www.googletagmanager.com/gtag/js?id="+id} strategy="afterInteractive"/>}
 <p>Com sua autorização, usamos o Google Analytics para medir visualizações, geração de planos e cliques. O serviço pode usar cookies e informações do navegador. Não incluímos disciplinas nem horários nos eventos personalizados. Recusar não limita o planejador. Você pode desativar as métricas aqui a qualquer momento.</p>
 <div className="mt-2 flex flex-wrap gap-3">{consent?<button className="min-h-11 rounded-lg border border-white/20 px-4 py-2 focus-visible:outline focus-visible:outline-violet-300" type="button" onClick={()=>choose(false)}>Desativar métricas</button>:<><button className="min-h-11 rounded-lg border border-white/20 px-4 py-2 focus-visible:outline focus-visible:outline-violet-300" type="button" onClick={()=>choose(true)}>Permitir métricas</button><button className="min-h-11 rounded-lg border border-white/20 px-4 py-2 focus-visible:outline focus-visible:outline-violet-300" type="button" onClick={()=>choose(false)}>Não permitir</button></>}</div>
 </aside>;
}
