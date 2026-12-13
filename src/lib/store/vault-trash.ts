import type {VaultItem} from "../types";
export type VaultTrashEntry={id:string;deletedAt:number;item:VaultItem};
export type VaultCollection={items:VaultItem[];trash:VaultTrashEntry[]};
export function vaultTrashKey(accountId:string){
 if(!accountId.trim())throw Error("Conta necessária.");
 return "varynth:vault:trash:v2:"+encodeURIComponent(accountId);
}
export function trashVaultItem(state:VaultCollection,id:string,now=Date.now()):VaultCollection{
 const item=state.items.find(x=>x.id===id);
 if(!item)return state;
 if(state.trash.some(x=>x.id===id))throw Error("Documento já presente na lixeira.");
 return {items:state.items.filter(x=>x.id!==id),trash:[{id,deletedAt:now,item},...state.trash]};
}
export function restoreVaultItem(state:VaultCollection,id:string):VaultCollection{
 const entry=state.trash.find(x=>x.id===id);
 if(!entry)return state;
 if(state.items.some(x=>x.id===entry.item.id))throw Error("Conflito de identificador; restauração cancelada.");
 return {items:[entry.item,...state.items],trash:state.trash.filter(x=>x.id!==id)};
}

export function openVaultCollection(storage:Pick<Storage,"getItem"|"setItem">,accountId:string){
 const key=vaultTrashKey(accountId);
 const read=():VaultCollection=>{
  const raw=storage.getItem(key);
  if(raw===null)return {items:[],trash:[]};
  const state=JSON.parse(raw);
  if(!state||!Array.isArray(state.items)||!Array.isArray(state.trash))throw Error("Coleção inválida.");
  return state;
 };
 const transact=(change:(state:VaultCollection)=>VaultCollection)=>{
  const previous=read();
  const next=change(previous);
  if(next!==previous)storage.setItem(key,JSON.stringify(next));
  return next;
 };
 return {read,transact,trash:(id:string)=>transact(state=>trashVaultItem(state,id)),restore:(id:string)=>transact(state=>restoreVaultItem(state,id))};
}
