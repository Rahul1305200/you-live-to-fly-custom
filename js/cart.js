(function(){
'use strict';
const $=id=>document.getElementById(id),C=window.YLFCore;
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
let storage;try{storage=localStorage;}catch(e){storage={getItem(){throw Error();},setItem(){throw Error();}};}
const cart=YLFCartStore.create(storage),dialog=$('cart-dialog');let busy=false;
const lock=fn=>navigator.locks?.request?navigator.locks.request('ylf-custom-cart',fn):Promise.resolve().then(fn);
function button(text,label,fn){const b=node('button','text-button',text);b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;return b;}
function count(){const n=cart.count();$('cart-count').textContent=n;$('open-cart').setAttribute('aria-label','View cart, '+n+' '+(n===1?'item':'items'));$('cart-total-count').textContent=n+' '+(n===1?'item':'items');}
function feedback(message=''){const status=cart.status();$('cart-notice').textContent=[message,cart.takeNotice(),!status.persistent?'Changes are kept for this session only because browser storage is unavailable.':''].filter(Boolean).join(' ');}
async function mutate(fn,focusId,kind,message=''){
 if(busy)return;busy=true;dialog.setAttribute('aria-busy','true');
 try{await lock(fn);render();feedback(message);const row=[...$('cart-items').children].find(x=>x.dataset.id===focusId);const target=row?.querySelector('[data-action="'+kind+'"]');if(target&&!target.disabled)target.focus();else $('cart-heading').focus();}
 catch(e){render();feedback(e.message);$('cart-heading').focus();}
 finally{busy=false;dialog.removeAttribute('aria-busy');}
}
function render(){
 count();const host=$('cart-items');host.replaceChildren();const items=cart.list();$('cart-empty').hidden=!!items.length;$('cart-summary').hidden=!items.length;
 for(const item of items){
  const row=node('article','cart-item');row.dataset.id=item.id;
  const img=node('img','cart-photo');img.src='assets/dress-front.png';img.alt='Little Black Dress';img.width=120;img.height=170;
  const info=node('div','cart-item-info');info.append(node('p','eyebrow','CUSTOM DESIGN ORDER'),node('h3',null,'Little Black Dress'),node('p','cart-profile',item.profile.profile_name));
  const fit=[item.profile.block,item.profile.fit_preference].map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(' · ');info.append(node('p','cart-fit',fit));
  const actions=node('div','cart-item-actions');
  actions.append(button('Edit measurements','Edit measurements for '+item.profile.profile_name,()=>{cart.refresh();const fresh=cart.list().find(x=>x.id===item.id);if(!fresh){render();feedback('This item is no longer in your cart.');return;}close();window.YLFEditCartItem(fresh);}),button('Remove','Remove '+item.profile.profile_name+' from cart',()=>mutate(()=>cart.remove(item.id),null,null,'Item removed.')));info.append(actions);
  const detail=node('details','cart-measurements');detail.append(node('summary',null,'Measurements'));const list=node('dl');
  function pair(label,value){list.append(node('dt',null,label),node('dd',null,value));}
  pair('Height',C.display(item.profile.height,'height',item.state.unit)+' '+item.state.unit);
  if(item.profile.weight!=null)pair('Weight',C.display(item.profile.weight,'weight',item.state.unit)+' '+(item.state.unit==='in'?'lb':'kg'));
  for(const f of YLF_FIELDS){const value=item.profile.measurements[f.key];if(value!=null)pair(f.label,C.display(value,f.key,item.state.unit)+' '+item.state.unit);}
  pair('Build',item.profile.build);pair('Posture',({straight:'Straight',forward:'Shoulders forward',upright:'Upright / arched'})[item.profile.posture]);
  detail.append(list);if(item.profile.notes)detail.append(node('p','cart-notes',item.profile.notes));info.append(detail);
  const quantity=node('div','cart-quantity');quantity.setAttribute('role','group');quantity.setAttribute('aria-label','Quantity for '+item.profile.profile_name);const val=node('span',null,item.quantity);val.setAttribute('aria-label','Quantity '+item.quantity);
  const change=delta=>()=>{cart.refresh();const current=cart.list().find(x=>x.id===item.id);if(!current)throw Error('This item is no longer in your cart.');return cart.quantity(item.id,current.quantity+delta);};
  const minus=button('−','Decrease quantity',()=>mutate(change(-1),item.id,'decrease')),plus=button('+','Increase quantity',()=>mutate(change(1),item.id,'increase'));
  minus.dataset.action='decrease';plus.dataset.action='increase';minus.disabled=item.quantity===1;plus.disabled=item.quantity===99;quantity.append(minus,val,plus);row.append(img,info,quantity);host.append(row);
 }
}
function open(message=''){cart.refresh();render();feedback(message);if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';$('cart-heading').focus();}
function close(){dialog.close();document.body.style.overflow='';$('open-cart').focus();}
$('open-cart').onclick=()=>open();$('close-cart').onclick=$('continue-shopping').onclick=close;dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
window.addEventListener('storage',event=>{if(event.key!==YLFCartStore.key&&event.key!==null)return;cart.refresh();count();if(dialog.open){const focused=document.activeElement;const id=focused?.closest('.cart-item')?.dataset.id,kind=focused?.dataset.action;render();feedback('Your cart was updated in another tab.');const row=[...$('cart-items').children].find(x=>x.dataset.id===id);const target=row?.querySelector('[data-action="'+kind+'"]');if(target&&!target.disabled)target.focus();else $('cart-heading').focus();}});
window.YLFCart={commit:(profile,state,editId,revision)=>lock(()=>cart.add(profile,state,editId,revision)),open};count();
})();
