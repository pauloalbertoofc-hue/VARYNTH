import {createAccountStorage,type AccountScope,type StoragePort} from "./account-scope";

export function scopedCollection<T>(storage:StoragePort,scope:AccountScope|null,name:string,validate:(value:unknown)=>value is T){
 const account=createAccountStorage(storage,scope);
 function read():T[]{
  const raw=account.getItem(name);
  if(raw===null)return [];
  const parsed:unknown=JSON.parse(raw);
  if(!Array.isArray(parsed)||!parsed.every(validate))throw new Error("Invalid stored collection");
  return parsed;
 }
 function replace(items:T[]){
  if(!Array.isArray(items)||!items.every(validate))throw new Error("Invalid collection");
  account.setItem(name,JSON.stringify(items));
 }
 return {read,replace,update:(change:(items:T[])=>T[])=>{const next=change(read());replace(next);return next;}};
}
