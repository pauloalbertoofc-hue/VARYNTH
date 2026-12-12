"use client";
import {useEffect,useRef} from "react";
import {commercialEvent} from "@/lib/study/commercial-events";
export default function CommercialTracking(){
 const viewed=useRef(false);
 useEffect(()=>{
  if(!viewed.current){viewed.current=true;commercialEvent("study_view");}
  const click=(event:MouseEvent)=>{
   const target=event.target;
   if(target instanceof Element && target.closest('a[href="/dashboard"]'))commercialEvent("platform_clicked");
  };
  document.addEventListener("click",click);
  return ()=>document.removeEventListener("click",click);
 },[]);
 return null;
}
