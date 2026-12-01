/* Browser-local cart. State is canonical; profile JSON is regenerated from it. */
(function(root){
'use strict';
const KEY='ylf.custom-cart.v1', MAX_ITEMS=100, MAX_QUANTITY=99;
const clone=value=>JSON.parse(JSON.stringify(value)), C=root.YLFCore;
function signature(profile){const {created_at,profile_id,...data}=profile;return JSON.stringify(data);}
function canonical(raw){
 if(!C.record(raw)||raw.version!==1||!C.record(raw.data))throw Error('The saved profile is incomplete. Please review your measurements.');
 const state=C.restore(raw);delete state.editingCartId;delete state.editingRevision;
 if([0,1,2,3].some(step=>C.missing(state,step).length))throw Error('Please complete the required measurements before adding this item.');
 return state;
}
function create(storage){
 let items=[],persistent=true,notice='',lastRaw;
 function read(){try{return storage.getItem(KEY);}catch(e){persistent=false;return undefined;}}
 function decode(raw){
  if(!raw)return [];
  try{const parsed=JSON.parse(raw),list=Array.isArray(parsed)?parsed:parsed.version===1&&Array.isArray(parsed.items)?parsed.items:null;
   if(!list)throw Error();const ids=new Set(),valid=[];
   for(const item of list.slice(0,MAX_ITEMS)){try{
    if(!C.record(item)||typeof item.id!=='string'||!item.id||item.id.length>100||ids.has(item.id)||item.productId!==82||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>MAX_QUANTITY)throw Error();
    const state=canonical(item.state);const created=new Date(item.profile?.created_at);const date=Number.isFinite(created.getTime())?created:new Date();
    valid.push({id:item.id,productId:82,quantity:item.quantity,revision:Number.isSafeInteger(item.revision)&&item.revision>0?item.revision:1,state,profile:C.exportProfile(state,date)});ids.add(item.id);
   }catch(e){notice='Some saved cart items could not be restored. Please review your cart.';}}
   if(list.length>MAX_ITEMS)notice='Your saved cart exceeded the item limit. Please review your cart.';return valid;
  }catch(e){notice='Your saved cart could not be restored. You can add your measurements again.';return [];}
 }
 function refresh(){const raw=read();if(raw!==undefined&&raw!==lastRaw){items=decode(raw);lastRaw=raw;}return clone(items);}
 function save(){try{const raw=JSON.stringify({version:1,items});storage.setItem(KEY,raw);lastRaw=raw;persistent=true;}catch(e){persistent=false;}}
 function result(){return {persistent,notice};}
 function id(){return root.crypto?.randomUUID?root.crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);}
 refresh();
 return {
  list:()=>clone(items),count:()=>items.reduce((n,item)=>n+item.quantity,0),status:result,refresh,
  takeNotice(){const value=notice;notice='';return value;},
  add(profile,raw,editId=null,expectedRevision=null){
   refresh();const state=canonical(raw),clean=C.exportProfile(state);let item;
   if(editId){item=items.find(x=>x.id===editId);if(!item)throw Error('This item was removed from your cart. Close this profile and add it again.');if(expectedRevision!==item.revision)throw Error('This cart item changed in another tab. Reopen it from your cart before editing.');}
   else item=items.find(x=>signature(x.profile)===signature(clean));
   if(item){if(!editId&&item.quantity>=MAX_QUANTITY)throw Error('The maximum quantity for one profile is '+MAX_QUANTITY+'.');item.profile=clean;item.state=state;item.revision++;if(!editId)item.quantity++;}
   else{if(items.length>=MAX_ITEMS)throw Error('Your cart is full. Remove an item before adding another.');items.push({id:id(),productId:82,quantity:1,revision:1,profile:clean,state});}
   save();return result();
  },
  quantity(id,value){refresh();const item=items.find(x=>x.id===id);if(!item)throw Error('This item is no longer in your cart.');if(!Number.isInteger(value)||value<1||value>MAX_QUANTITY)throw Error('Choose a whole quantity from 1 to '+MAX_QUANTITY+'.');item.quantity=value;item.revision++;save();return result();},
  remove(id){refresh();items=items.filter(x=>x.id!==id);save();return result();}
 };
}
root.YLFCartStore={create,key:KEY};
})(globalThis);
