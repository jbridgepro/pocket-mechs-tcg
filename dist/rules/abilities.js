(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Defs=node?require('./card-defs.js'):root.CardDefs;
const Status=node?require('./status.js'):root.RulesStatus;
const Fx=node?require('./effects.js'):root.RulesEffects;
const list=card=>Defs.get(card.id)?.abilities||[];
const get=(card,slot)=>list(card)[slot-1]||null;
const passives=u=>Defs.get(u.id)?.passives||[];
// Display strings for the HUD, same fields the card data already uses.
function describe(card){
  const a=list(card);if(!a.length)return {};
  const o={};a.forEach((x,i)=>{o['ability'+(i?2:'')]=x.name+(x.reactive?' (Reactive)':x.passive?' (Passive)':' ('+x.cost+' EP)');o['effect'+(i?2:'')]=x.text});return o;
}
const reach=Fx.reach;
// A Beguiled Mech cannot target whoever beguiled it; some Mechs hide from certain attackers.
const canTarget=(g,att,t)=>!passives(t).some(p=>p.hides&&p.hides(g,t,att))&&!att.status?.some(s=>s.name==='beguiled'&&s.by===t.uid);
const costOf=(u,a)=>Math.max(0,a.cost+(u.costMod||0));
const atkBonus=(g,u)=>passives(u).reduce((n,p)=>n+(p.atkBonus?p.atkBonus(g,u):0),0);
function targets(g,u,slot){
  const a=get(u,slot);if(!a)return [];
  if(a.target==='self')return [u.uid];
  return g.units.filter(t=>t.hpNow>0&&(a.side==='ally'?t.owner===u.owner:t.owner!==u.owner)&&reach(g,u,t,a.range??1)&&(a.minRange==null||Math.abs(t.phase-u.phase)>=a.minRange)&&canTarget(g,u,t)&&(!a.pick||a.pick(g,u,t))).map(t=>t.uid);
}
// Returns {ok,reason}. Per-player limit is one ability per Speed Phase per turn (rulebook §3).
function canUse(g,u,slot){
  const a=get(u,slot),p=g.players[u.owner];
  if(!a)return {ok:false,reason:'This card has no such ability.'};
  if(a.passive)return {ok:false,reason:'Passive ability: always active.'};
  if(u.hpNow<=0)return {ok:false,reason:'This Mech is destroyed.'};
  const stop=Status.blocker(u,'ability');if(stop)return {ok:false,reason:u.name+' is '+stop+'.'};
  if((p.abilities||[]).includes(u.phase))return {ok:false,reason:'An ability was already used in this phase.'};
  if(a.once&&u.once?.[slot]===g.round)return {ok:false,reason:'Already used this round.'};
  if(a.noConsecutive&&u.once?.[slot]===g.round-1)return {ok:false,reason:'Cannot be used in consecutive rounds.'};
  if(u.epNow<costOf(u,a))return {ok:false,reason:'Not enough EP for that ability.'};
  const mv=a.effects.find(e=>e.shift&&e.required);
  if(mv&&!Fx.shiftOptions(g,u,mv.shift).length)return {ok:false,reason:'No open phase to move to.'};
  if(!targets(g,u,slot).length)return {ok:false,reason:'No legal target in range.'};
  return {ok:true};
}
// Pays the cost, resolves the effects and returns events for the UI. Throws on an illegal use.
// choices: {phase} destination for a move, {extra} EP spent on an ability's optional boost.
function resolve(g,u,slot,ids=[],choices={}){
  const chk=canUse(g,u,slot);if(!chk.ok)throw Error(chk.reason);
  const a=get(u,slot),legal=targets(g,u,slot);
  const max=a.count?.max,weak=(x,y)=>{const f=id=>{const t=g.units.find(z=>z.uid===id);return t.hpNow+t.apNow};return f(x)-f(y)};
  if(a.count==='all')ids=legal;else if(a.target==='self')ids=[u.uid];
  else if(max){if(!choices.exact&&ids.length&&ids.length<max)ids=[...ids,...legal.filter(id=>!ids.includes(id)).sort(weak).slice(0,max-ids.length)];if(ids.length>max)throw Error('Choose at most '+max+' targets.')}
  if(!ids.length||ids.some(id=>!legal.includes(id))||new Set(ids).size!==ids.length)throw Error('Choose legal targets in range.');
  const t=ids.map(id=>g.units.find(x=>x.uid===id));
  const cost=costOf(u,a),extra=a.extra?Math.max(0,Math.min(a.extra.max,Math.floor(choices.extra)||0,u.epNow-cost)):0;
  u.epNow-=cost+extra;u.costMod=0;(g.players[u.owner].abilities||(g.players[u.owner].abilities=[])).push(u.phase);
  if(a.once||a.noConsecutive)(u.once||(u.once={}))[slot]=g.round;
  if(a.effects.some(e=>e.damage!=null))u.revealed=g.round;
  Fx.say(g,u.name+' used '+a.name+(a.target==='self'?'.':' on '+t.map(x=>x.name).join(', ')+'.'));
  return [{type:'ability',source:u.uid,name:a.name,targets:ids},...Fx.run(g,u,a.effects,t,{choices,extra,isAbility:true,range:a.range??1})];
}
root.Abilities={list,get,describe,reach,canTarget,atkBonus,costOf,targets,canUse,resolve};if(node)module.exports=root.Abilities;
})(typeof globalThis!=='undefined'?globalThis:this);
