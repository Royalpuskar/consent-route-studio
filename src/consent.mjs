// Synthetic local-only policy demonstration. Not a signed or network authorization token.
export const CATEGORIES = Object.freeze(["food","learning","shelter"]);
export const FIELDS = Object.freeze(["category","language","accessible"]);
export const RESOURCES = Object.freeze([
  Object.freeze({id:"pantry",name:"Sample Community Pantry",category:"food",language:"en",accessible:true}),
  Object.freeze({id:"meal",name:"Example Shared Kitchen",category:"food",language:"id",accessible:false}),
  Object.freeze({id:"classroom",name:"Demo Learning Center",category:"learning",language:"en",accessible:true}),
  Object.freeze({id:"library",name:"Fictional Skills Library",category:"learning",language:"id",accessible:true}),
  Object.freeze({id:"dayroom",name:"Sample Day Shelter",category:"shelter",language:"en",accessible:true})
]);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const validTime=v=>Number.isSafeInteger(v)&&v>=0;
const deny=(reason,state)=>({ok:false,reason,state,results:[]});
export function grant(category,fields,now){
  if(!CATEGORIES.includes(category)||!Array.isArray(fields)||!validTime(now))throw new Error("Invalid synthetic consent");
  if(fields.length!==new Set(fields).size||!fields.includes("category")||!fields.every(x=>FIELDS.includes(x)))
    throw new Error("Unknown or repeated fields");
  return {category,fields:[...fields],active:true,issuedAt:now,expiresAt:now+300000,seen:[]};
}
export function revoke(state){
  if(!state||!Array.isArray(state.fields)||!Array.isArray(state.seen))throw new Error("Invalid state");
  return {...state,active:false,seen:[...state.seen]};
}
export function route(state,input,nonce,now){
  if(!state||!state.active)return deny("Consent not active",state);
  if(!validTime(now)||now<state.issuedAt||now>=state.expiresAt)return deny("Consent expired or invalid time",state);
  if(typeof nonce!=="string"||!/^[-\w]{8,64}$/.test(nonce))return deny("Invalid request identifier",state);
  if(!Array.isArray(state.seen)||state.seen.includes(nonce))return deny("Repeated request rejected",state);
  if(input===null||typeof input!=="object"||Array.isArray(input))return deny("Invalid payload",state);
  const keys=Object.keys(input);
  if(!keys.includes("category")||keys.some(k=>!state.fields.includes(k)||!FIELDS.includes(k)))
    return deny("Field not permitted",state);
  if(input.category!==state.category)return deny("Category not permitted",state);
  if(own(input,"language")&&!["en","id"].includes(input.language))return deny("Invalid language",state);
  if(own(input,"accessible")&&typeof input.accessible!=="boolean")return deny("Invalid accessibility preference",state);
  const results=RESOURCES.filter(r=>r.category===input.category
    &&(!own(input,"language")||r.language===input.language)
    &&(!own(input,"accessible")||!input.accessible||r.accessible)
  ).map(r=>({...r}));
  return {ok:true,reason:"Synthetic resources matched; no network request made",
    state:{...state,fields:[...state.fields],seen:[...state.seen,nonce]},results};
}
