(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Phase=node?require('../deploy-policy.js'):root.DeployPolicy;
const Defs=node?require('./card-defs.js'):root.CardDefs;
const Status=node?require('./status.js'):root.RulesStatus;
const Fx=node?require('./effects.js'):root.RulesEffects;
const list=card=>Defs.abilitiesOf(card);
const get=(card,slot)=>list(card)[slot-1]||null;
const passives=u=>Defs.passivesOf(u);
// Display strings for the HUD, same fields the card data already uses.
function describe(card){
  const a=list(card);if(!a.length)return {};
  const o={};a.forEach((x,i)=>{o['ability'+(i?2:'')]=x.name+(x.reactive?' (Reactive)':x.passive?' (Passive)':' ('+x.cost+' EP)');o['effect'+(i?2:'')]=x.text});return o;
}
const reach=Fx.reach;
// A Beguiled Mech cannot target whoever beguiled it; some Mechs hide from certain attackers.
const canTarget=(g,att,t,std=false)=>!passives(t).some(p=>p.hides&&p.hides(g,t,att,std))&&!att.status?.some(s=>s.name==='beguiled'&&s.by===t.uid);
const costOf=(u,a)=>Math.max(0,a.cost+(u.costMod||0)+passives(u).reduce((n,p)=>n+(p.costDelta?p.costDelta(u):0),0));
// ATK added to a standard attack: passives, plus Leafeon's Eco-Blade (+3 ATK when it has exactly 0 AP).
const atkBonus=(g,u)=>Fx.atkBonus(g,u)+(u.tags?.includes('ecoblade')&&Phase.effectiveAP(u)===0?3:0);
// Called after a standard attack lands: Eco-Blade adds 1 unblockable damage, once.
function afterAttack(g,u,t){if(u.tags?.includes('ecoblade')&&g.units.includes(t)){u.tags=u.tags.filter(x=>x!=='ecoblade');Fx.dealDamage(g,u,t,{amount:1,direct:true,noTrigger:true})}}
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
  if(!a.drone&&(p.abilities||[]).includes(u.phase))return {ok:false,reason:'An ability was already used in this phase.'};
  if(a.oncePerGame&&u.gameUsed?.[slot])return {ok:false,reason:'Already used this game.'};
  if(a.require){const why=a.require(g,u);if(why)return {ok:false,reason:why}}
  if(a.asAttack){if(u.attacked||(p.attacks||[]).includes(u.phase))return {ok:false,reason:'Already attacked in this phase.'};const stop2=Status.blocker(u,'attack');if(stop2)return {ok:false,reason:u.name+' is '+stop2+' and cannot attack.'}}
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
  const t=ids.map(id=>g.units.find(x=>x.uid===id));if(a.order==='phase')t.sort((x,y)=>x.phase-y.phase);
  const cost=costOf(u,a),extra=a.extra?Math.max(0,Math.min(a.extra.max,Math.floor(choices.extra)||0,u.epNow-cost)):0;
  u.epNow-=cost+extra;u.costMod=0;if(!a.drone)(g.players[u.owner].abilities||(g.players[u.owner].abilities=[])).push(u.phase);
  if(a.oncePerGame)(u.gameUsed||(u.gameUsed={}))[slot]=true;
  if(a.once||a.noConsecutive)(u.once||(u.once={}))[slot]=g.round;
  if(a.effects.some(e=>e.damage!=null))u.revealed=g.round;
  Fx.say(g,u.name+' used '+a.name+(a.target==='self'?'.':' on '+t.map(x=>x.name).join(', ')+'.'));
  const events=[{type:'ability',source:u.uid,name:a.name,targets:ids},...Fx.run(g,u,a.effects,t,{choices,extra,isAbility:true,range:a.range??1,forms:a.forms})];
  if(a.overdrive&&choices.overdrive&&u.epNow>=a.overdrive.cost&&g.units.includes(t[0])){u.epNow-=a.overdrive.cost;Fx.say(g,u.name+' goes into overdrive.');events.push(...Fx.run(g,u,a.overdrive.effects,[t[0]],{isAbility:true,range:a.range??1}))}
  return events;
}
// Questions a player must answer before using an ability: [{key,title,options:[{value,label}]}]. Defaults apply when unanswered.
function questions(g,u,slot,ids=[]){
  const a=get(u,slot);if(!a||a.passive||!canUse(g,u,slot).ok)return [];
  const qs=[],left=u.epNow-costOf(u,a);
  if(a.extra&&left>0){const max=Math.min(a.extra.max,left);qs.push({key:'extra',title:a.name+': spend extra EP?',options:[...Array(max+1).keys()].map(n=>({value:n,label:n?'+'+n+' EP (+'+n+' damage)':'No extra EP'}))})}
  if(a.overdrive&&left>=a.overdrive.cost)qs.push({key:'overdrive',title:a.name+': overdrive?',options:[{value:false,label:'No'},{value:true,label:'Overdrive (+'+a.overdrive.cost+' EP)'}]});
  if(a.forms)qs.push({key:'form',title:'Choose a form',options:Object.entries(a.forms).map(([k,v])=>({value:k,label:v.label}))});
  const mv=a.effects?.find(e=>e.shift&&e.shift.exact==null),hz=a.effects?.find(e=>e.hazard);
  if(mv){const o=Fx.shiftOptions(g,u,mv.shift,null,false);if(o.length>1)qs.push({key:'phase',title:a.name+': move to which phase?',options:o.map(p=>({value:p,label:'Phase '+(p+1)}))})}
  else if(hz){const o=(hz.hazard.any?[0,1,2,3,4]:[u.phase-1,u.phase+1]).filter(p=>p>=0&&p<=4);if(o.length>1)qs.push({key:'phase',title:a.name+': which lane?',options:o.map(p=>({value:p,label:'Phase '+(p+1)}))})}
  if(a.forceTarget&&ids[0]){const v=g.units.find(x=>x.uid===ids[0]);if(v){const o=g.units.filter(x=>x.uid!==v.uid&&x.hpNow>0&&reach(g,v,x,1,true));if(o.length)qs.push({key:'forced',title:'Force '+v.name+' to attack which Mech?',options:o.map(x=>({value:x.uid,label:x.name+(x.owner===v.owner?' (its ally)':'')}))})}}
  return qs;
}
function score(g,who){
  const opp=who==='player'?'ai':who==='ai'?'player':1-who;
  const val=u=>u.hpNow+0.5*Phase.effectiveAP(u)+0.1*u.epNow+0.3*Phase.effectiveAttack(u)+(u.status?.length?-1.5*u.status.length:0);
  let s=12*(g.players[who].vp-g.players[opp].vp);
  for(const u of g.units){
    const sign=u.owner===who?1:-1;
    s+=sign*val(u);
    s+=sign*((u.tags?.length||0)+(u.burrowFrom!=null?4:0)+(u.form?3:0)+2*(u.coat||0)+(u.shell?2:0)+(u.tempAP||0)*0.5);
    for(const h of g.hazards||[])if(h.phase===u.phase&&h.exceptClass!==u.class)s-=sign*h.dmg*h.rounds;
  }
  s+=0.4*(g.players[who].scrap-g.players[opp].scrap);
  return s;
}
root.Abilities={list,get,describe,reach,canTarget,atkBonus,afterAttack,costOf,targets,canUse,resolve,questions,score};if(node)module.exports=root.Abilities;
})(typeof globalThis!=='undefined'?globalThis:this);
