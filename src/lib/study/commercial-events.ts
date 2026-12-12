export type CommercialEvent = "study_view"|"study_generated"|"study_export_clicked"|"platform_clicked";
export function commercialEvent(event:CommercialEvent){
 if(typeof window==="undefined")return;
 window.dispatchEvent(new CustomEvent("varynth:commercial",{detail:{event}}));
}
