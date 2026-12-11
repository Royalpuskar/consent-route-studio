import test from 'node:test';
import assert from 'node:assert/strict';
import {CATEGORIES,FIELDS,RESOURCES,grant,route,revoke} from '../src/consent.mjs';

test('synthetic fixtures contain no real contact data',()=>{
  assert.equal(CATEGORIES.length,3);
  assert.ok(RESOURCES.every(r=>!('address' in r)&&!('email' in r)&&!('phone' in r)));
});
test('deny by default and reject unexpected categories',()=>{
  assert.equal(route(undefined,{category:'food'},'request-001',0).ok,false);
  assert.throws(()=>grant('medical',['category'],0));
});
test('grant requires category and explicit, unique known fields',()=>{
  assert.throws(()=>grant('food',[],10));
  assert.throws(()=>grant('food',['category','category'],10));
  assert.throws(()=>grant('food',['category','secret'],10));
  assert.deepEqual(grant('food',['category'],10).fields,['category']);
});
test('scoped route includes only synthetic records',()=>{
  const consent=grant('learning',['category','language'],100);
  const found=route(consent,{category:'learning',language:'id'},'request-001',120);
  assert.equal(found.ok,true);
  assert.deepEqual(found.results.map(x=>x.id),['library']);
  assert.equal(found.state.seen.length,1);
});
test('blocks fields that were not explicitly shared',()=>{
  const consent=grant('food',['category'],100);
  const r=route(consent,{category:'food',language:'en'},'request-001',120);
  assert.equal(r.ok,false); assert.equal(r.reason,'Field not permitted');
  assert.equal(consent.seen.length,0);
});
test('blocks category mismatch and sensitive unknown fields',()=>{
  const consent=grant('food',['category'],100);
  assert.equal(route(consent,{category:'shelter'},'request-001',120).ok,false);
  assert.equal(route(consent,{category:'food',email:'sensitive'},'request-001',120).ok,false);
});
test('revoked consent cannot route a previously allowed request',()=>{
  const consent=grant('food',['category'],100);
  const out=route(revoke(consent),{category:'food'},'request-001',120);
  assert.equal(out.ok,false);assert.equal(out.reason,'Consent not active');
});
test('expiry checks both time bounds',()=>{
  const consent=grant('food',['category'],100);
  assert.equal(route(consent,{category:'food'},'request-001',99).ok,false);
  assert.equal(route(consent,{category:'food'},'request-001',300100).ok,false);
  assert.equal(route(consent,{category:'food'},'request-001',300099).ok,true);
});
test('replay identifier is rejected after successful routing',()=>{
  const consent=grant('food',['category'],100);
  const first=route(consent,{category:'food'},'request-001',101);
  assert.equal(first.ok,true);
  const second=route(first.state,{category:'food'},'request-001',102);
  assert.equal(second.ok,false);assert.equal(second.reason,'Repeated request rejected');
});
test('invalid payload and nonce fail closed',()=>{
  const consent=grant('food',['category'],100);
  assert.equal(route(consent,null,'request-001',101).ok,false);
  assert.equal(route(consent,{category:'food'},'a',101).ok,false);
  assert.equal(route(consent,{category:'food',accessible:'true'},'request-001',101).ok,false);
  assert.equal(route(consent,{category:'food',language:'fr'},'request-001',101).ok,false);
});
