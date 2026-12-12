export type AccountScope = Readonly<{id:string}>;
export type StoragePort = Pick<Storage,"getItem"|"setItem"|"removeItem">;
export function resolveAccountScope(user:{id?:string|null}|null|undefined):AccountScope|null {
 const id=user?.id;
 return typeof id==="string"&&id.trim()!==""?Object.freeze({id}):null;
}
export function createAccountStorage(storage:StoragePort,scope:AccountScope|null){
 if(!scope||!scope.id.trim())throw new Error("Authenticated account required");
 const prefix="varynth:account:v2:"+encodeURIComponent(scope.id)+":";
 const key=(name:string)=>{if(!name.trim())throw new Error("Storage name required");return prefix+encodeURIComponent(name);};
 return {
  getItem:(name:string)=>storage.getItem(key(name)),
  setItem:(name:string,value:string)=>storage.setItem(key(name),value),
  removeItem:(name:string)=>storage.removeItem(key(name)),
 };
}
