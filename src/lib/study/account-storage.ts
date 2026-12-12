export type StudyIdentity = {id?:string|null;email?:string|null};
export function studyStorageKey(user:StudyIdentity|null|undefined,kind:"profile"|"plan"):string|null {
 const identity=user?.id?.trim()||user?.email?.trim();
 if(!identity)return null;
 return "varynth:study:"+kind+":v1:"+encodeURIComponent(identity);
}
