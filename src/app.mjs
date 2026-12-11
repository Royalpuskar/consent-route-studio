import {grant,revoke,route} from './consent.mjs';
const $=id=>document.getElementById(id);
let state=null;
let sequence=0;
const clear=()=>$('results').replaceChildren();
const status=message=>{$('status').textContent=message;};
$('grant').addEventListener('click',()=>{
  const fields=['category'];
  if($('language-field').checked)fields.push('language');
  if($('accessible-field').checked)fields.push('accessible');
  state=grant($('category').value,fields,Date.now());
  clear();status('Local consent granted for '+$('category').value+'; expires in five minutes.');
});
$('lookup').addEventListener('click',()=>{
  const input={category:$('category').value};
  if($('language-field').checked)input.language='en';
  if($('accessible-field').checked)input.accessible=true;
  const out=route(state,input,'request-'+String(++sequence).padStart(8,'0'),Date.now());
  state=out.state;
  clear();status(out.reason);
  if(out.ok){for(const item of out.results){
    const li=document.createElement('li');li.textContent=item.name+' — fictional '+item.category+' example';
    $('results').append(li);
  }}
});
$('revoke').addEventListener('click',()=>{if(state)state=revoke(state);clear();status('Consent revoked. Further routing is denied.');});
$('category').addEventListener('change',()=>{if(state)state=revoke(state);clear();status('Category changed; grant a new consent scope.');});
