(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Phase=node?require('../deploy-policy.js'):root.DeployPolicy;
const Status=node?require('./status.js'):root.RulesStatus;
const Triggers=node?require('./triggers.js'):root.RulesTriggers;
const Defs=node?require('./card-defs.js'):root.CardDefs;
const say=(g,t)=>{g.log.unshift(t);g.log=g.log.slice(0,30)};
const other=o=>o==='player'?'ai':o==='ai'?'player':1-o;
const passives=u=>Defs.passivesOf(u);
// ATK bonuses from passives (Decidueye, Blastoise's shell, Infernape's rage).
const atkBonus=(g,u)=>passives(u).reduce((n,p)=>n+(p.atkBonus?p.atkBonus(g,u):0),0);
const pseudo=(g,name,owner)=>({uid:'src:'+name,name,owner,class:'Toxic',hpNow:1});   // damage source for statuses and hazards
// Can u reach t? base is the range (number or 'any'); std marks a standard attack (Aerial and Noivern reach any phase).
function reach(g,u,t,base=1,std=false){
  if(u.tags?.includes('anyRange')||passives(u).some(p=>p.anyRange)||base==='any'||(std&&(u.class==='Aerial'||u.name==='Noivern')))return true;
  return Math.abs(t.phase-u.phase)<=(u.tags?.includes('range2')?Math.max(base,2):base);
}
// Every KO goes through here: discard, VP, pilot scrap, win check. A self-KO scores for the opponent.
function destroy(g,killer,t){
  const scorer=killer.owner===t.owner?other(t.owner):killer.owner,p=g.players[scorer],points=2+(t.support||t.droneAttached?1:0),num=typeof scorer==='number',who=num?'Player '+(scorer+1):scorer==='ai'?'AI':'You';
  g.units=g.units.filter(u=>u.uid!==t.uid);const owner=g.players[t.owner];owner.discard.push(t);p.vp+=points;
  if(typeof t.armor==='string')(owner.equipDiscard||(owner.equipDiscard=[])).push(t.armor);
  if(t.support&&Defs.items[t.support]?.returns)(owner.freeDrones||(owner.freeDrones=[])).push(t.support);
  if(p.pilot==='Don Giovanni'&&scorer===killer.owner)p.scrap=Math.min(10,p.scrap+2);
  say(g,t.name+' destroyed. '+who+' +'+points+' VP.');
  if(p.vp>=15){g.stage='finished';g.winner=scorer;if(num)say(g,who+' wins!')}
  Triggers.fire(g,'afterKill',{source:killer,target:t});
}
// The one damage pipeline: armor matrix -> coating -> beforeDamage -> AP (+passive AP) -> HP -> afterDamage -> destroy.
// spec: {amount, direct: skip armor and AP, ignoreAP: true | n AP points skipped, noTrigger}
function dealDamage(g,src,t,spec){
  let amount=Math.max(0,Math.floor(spec.amount));
  if(!spec.direct){
    if(t.armor==='thermal'&&['Pyro','Lightning'].includes(src.class))amount=Math.floor(amount/2);
    if(t.armor==='hydro'&&src.class==='Aqua')amount=0;
  }
  let coatUsed=false;
  if(!spec.noTrigger&&src.tags?.includes('dna')&&src.owner!==t.owner)amount*=2;
  if(!spec.noTrigger&&t.coat>0&&amount>0){coatUsed=true;amount--;t.coat--;if(src.hpNow>0&&g.units.includes(src))Status.add(src,'corrosion',{rounds:2,by:t.owner,g})}
  const ctx={source:src,target:t,amount,spec};
  if(!spec.noTrigger)Triggers.fire(g,'beforeDamage',ctx);amount=Math.max(0,ctx.amount);
  let ap=0;
  if(!spec.direct&&spec.ignoreAP!==true&&!ctx.noAP){
    const bonus=passives(t).reduce((n,p)=>n+(p.apBonus?p.apBonus(g,t):0),0),room=Math.max(0,Phase.effectiveAP(t)+bonus-(spec.ignoreAP||0));
    ap=Math.min(amount,room);Phase.absorbAP(t,Math.max(0,ap-bonus));
  }
  let hp=amount-ap;
  if(spec.ability&&t.tags?.includes('guardian')&&src.owner!==t.owner&&t.hpNow-hp<1)hp=Math.max(0,t.hpNow-1);
  t.hpNow-=hp;
  const events=[{type:'damage',source:src.uid,target:t.uid,amount,ap,hp}];
  if(!spec.noTrigger)Triggers.fire(g,'afterDamage',{source:src,target:t,amount,ap,hp,coatUsed,spec});
  if(t.hpNow<=0&&t.tags?.includes('rainbow')&&!t.resurrected&&g.units.includes(t)){t.hpNow=1;t.resurrected=true;say(g,t.name+' refuses to fall!');events.push({type:'resurrect',target:t.uid})}
  const destroyed=t.hpNow<=0&&g.units.includes(t);
  if(destroyed){destroy(g,src,t);events.push({type:'destroyed',target:t.uid})}
  return {amount,ap,hp,destroyed,events};
}
// Phases a Mech may move to. dir: 'accel' toward Phase 1, 'decel' away, 'toward' the reference Mech, else any.
// Voluntary moves (forced=false) are blocked by Bound and, toward Phase 1, by Slowed. Never onto another friendly Mech.
function shiftOptions(g,u,spec,ref,forced){
  if(!forced&&Status.blocker(u,'move'))return [];
  if(forced&&spec.dir==='decel'&&passives(u).some(p=>p.noForcedDecel))return [];
  return [0,1,2,3,4].filter(p=>p!==u.phase&&Math.abs(p-u.phase)<=spec.max
    &&(spec.dir!=='accel'||p<u.phase)&&(spec.dir!=='decel'||p>u.phase)&&(spec.dir!=='toward'||!ref||Math.abs(p-ref.phase)<Math.abs(u.phase-ref.phase))
    &&(forced||!Status.has(u,'slowed')||p>u.phase)&&!g.units.some(x=>x.owner===u.owner&&x.uid!==u.uid&&x.phase===p));
}
const inRange=(v,{min=-Infinity,max=Infinity})=>v>=min&&v<=max;
// Target conditions read the snapshot taken before any effect ran (AP, SP); self and Toxin conditions read live state.
function holds(c,g,u,t,ctx){
  if(!c)return true;if(c==='killed')return ctx.killed.has(t.uid);
  const pre=ctx.pre[t.uid]||{ap:Phase.effectiveAP(t),sp:Number(t.sp)||0};
  return (c.within==null||Math.abs(t.phase-u.phase)<=c.within)&&(c.beyond==null||Math.abs(t.phase-u.phase)>c.beyond)&&(!c.killed||ctx.killed.has(t.uid))
    &&(!c.selfAP||inRange(Phase.effectiveAP(u),c.selfAP))&&(!c.selfHP||inRange(u.hpNow,c.selfHP))
    &&(!c.targetAP||inRange(pre.ap,c.targetAP))&&(!c.targetAPBelowAtk||pre.ap<Phase.effectiveAttack(u))&&(!c.targetSP||inRange(pre.sp,c.targetSP))
    &&(!c.targetToxin||inRange(Status.get(t,'toxin')?.stacks||0,c.targetToxin))&&(!c.targetHas||Status.has(t,c.targetHas))&&(!c.targetClass||t.class===c.targetClass)&&(!c.targetFull||t.hpNow>=t.hp)&&(!c.selfArmor||!!u.armor)
    &&(c.selfPhase==null||u.phase===c.selfPhase)&&(!c.enemyInPhase||g.units.some(x=>x.owner!==u.owner&&x.phase===u.phase))
    &&(!c.targetAPBroken||(pre.ap>0&&Phase.effectiveAP(t)===0))&&(!c.ownerScrap||inRange(g.players[u.owner].scrap,c.ownerScrap))&&(!c.moved||ctx.moved?.has(t.uid))&&(!c.notMoved||u.movedRound!==g.round);
}
// Damage amounts: a number, or {atk:+n} ATK based, {hp:true} current HP, {sp:'Class'} friendly SP total, {mul:n} multiplier.
function amountOf(a,g,u){
  if(typeof a==='number')return a;
  const sum=a.sp?g.units.filter(x=>x.owner===u.owner&&x.class===a.sp&&!Status.has(x,'drained')).reduce((n,x)=>n+(Number(x.sp)||0),0):0;
  return ((a.atk!=null?Phase.effectiveAttack(u)+a.atk+atkBonus(g,u):0)+(a.baseAtk!=null?(Number(u.atk)||0)+a.baseAtk+atkBonus(g,u):0)+(a.hp?u.hpNow:0)+sum+(a.add||0))*(a.mul||1);
}
// The enemy Mech a reaction answers: the attacker if in reach, otherwise the weakest enemy in reach.
function pickFoe(g,u,ctx){
  if(ctx.source&&ctx.source.owner!==u.owner&&g.units.includes(ctx.source)&&reach(g,u,ctx.source,1))return ctx.source;
  return g.units.filter(x=>x.owner!==u.owner&&x.hpNow>0&&reach(g,u,x,1)).sort((a,b)=>a.hpNow+a.apNow-b.hpNow-b.apNow)[0];
}
const weakestInReach=(g,u,not)=>g.units.filter(x=>x.owner!==u.owner&&x.hpNow>0&&x.uid!==not&&reach(g,u,x,1)).sort((a,b)=>a.hpNow+a.apNow-b.hpNow-b.apNow)[0];
const markAttack=(g,u)=>{u.attacked=true;const p=g.players[u.owner];if(!p.attacks)p.attacks=[];if(!p.attacks.includes(u.phase))p.attacks.push(u.phase);p.combatStarted=true};
const addTag=(u,t)=>{u.tags=u.tags||[];if(!u.tags.includes(t))u.tags.push(t)};
const FIELDS=['uid','owner','phase','printedPhase','hpNow','apNow','epNow','roundBuff','attacked','status','tags','bonusAttacks','jump','once','revealed','coat','costMod','support','supportUsed','droneAttached','print','freeDeploy'];
// Back to the owner's hand as the printed card (attachments lost), free to redeploy.
function recall(g,u){
  const card={...u};for(const k of FIELDS)delete card[k];Object.assign(card,u.print||{});card.armor=0;card.freeDeploy=true;
  g.units=g.units.filter(x=>x.uid!==u.uid);g.players[u.owner].hand.push(card);
}
function placeHazard(g,u,spec,want){
  const opts=spec.any?[0,1,2,3,4]:[u.phase-1,u.phase+1].filter(p=>p>=0&&p<=4),enemies=p=>g.units.filter(x=>x.owner!==u.owner&&x.phase===p).length;
  const phase=opts.includes(want)?want:opts.sort((a,b)=>enemies(b)-enemies(a)||a-b)[0];
  (g.hazards||(g.hazards=[])).push({phase,owner:u.owner,dmg:spec.dmg,rounds:spec.rounds,by:u.uid,name:spec.name||'Toxic Zone',exceptClass:spec.exceptClass,when:spec.when});
  return phase;
}
function hazardHit(g,u,h){
  say(g,u.name+' is hit by '+h.name+' in Phase '+(h.phase+1)+'.');
  return dealDamage(g,pseudo(g,h.name,h.owner),u,{amount:h.dmg,direct:true,noTrigger:true});
}
const hazardsFor=(g,u)=>(g.hazards||[]).filter(h=>h.phase===u.phase&&h.exceptClass!==u.class);
const enterPhase=(g,u)=>{
  for(const x of g.units)if(x.status)x.status=x.status.filter(s=>!(s.name==='entangled'&&s.by===u.uid));   // when the host moves, its Entanglement tokens are removed
  Triggers.fire(g,'enteredPhase',{unit:u});
  for(const h of hazardsFor(g,u)){if(!g.units.includes(u))break;hazardHit(g,u,h)}
};
// Zones hit on entering, and at the end of the owner's turn (or at its start when the zone says when:'start').
const turnHazards=(g,owner,when)=>{for(const u of [...g.units])if(u.owner===owner)for(const h of hazardsFor(g,u)){if(!g.units.includes(u))break;if((h.when==='start')===(when==='start'))hazardHit(g,u,h)}};
const endTurnHazards=(g,owner)=>turnHazards(g,owner,'end');
const expireHazards=g=>{g.hazards=(g.hazards||[]).map(h=>({...h,rounds:h.rounds-1})).filter(h=>h.rounds>0)};
// Start of a player's turn: Toxic loses 1 AP and 1 HP (not below 1); Corrosion deals 1 per stack ignoring armor; then startTurn passives.
function startTurn(g,owner){
  for(const u of [...g.units]){
    if(u.owner!==owner||!u.status)continue;
    if(Status.has(u,'toxic')){if(Phase.effectiveAP(u)>1)Phase.absorbAP(u,1);if(u.hpNow>1)u.hpNow--;say(g,u.name+' suffers Toxic damage.')}
    const c=Status.get(u,'corrosion');
    if(c&&g.units.includes(u)){say(g,u.name+' takes '+c.stacks+' corrosion damage.');dealDamage(g,pseudo(g,'Corrosion',other(owner)),u,{amount:c.stacks,direct:true,noTrigger:true})}
  }
  turnHazards(g,owner,'start');
  Triggers.fire(g,'startTurn',{owner});
}
// Interprets an effect list. Each effect runs once per target; to:'self' redirects the result to the caster.
function run(g,unit,effects,targets,ctx={}){
  const events=[];ctx.killed=ctx.killed||new Set();ctx.pre=ctx.pre||Object.fromEntries(targets.map(t=>[t.uid,{ap:Phase.effectiveAP(t),sp:Number(t.sp)||0}]));
  for(const e of effects){
   const list=e.flank?g.units.filter(x=>x.owner!==unit.owner&&x.hpNow>0&&x.uid!==targets[0].uid&&Math.abs(x.phase-targets[0].phase)===1):e.primary?targets.slice(0,1):targets;
   for(const [i,t] of list.entries()){
    if((e.first&&i>0)||!holds(e.if,g,unit,t,ctx)||(e.to!=='self'&&!g.units.includes(t)))continue;
    const s=e.to==='self'?unit:t;
    if(e.damage!=null){const r=dealDamage(g,unit,s,{amount:amountOf(e.damage,g,unit)+(e.extra||0)*(ctx.extra||0),ignoreAP:e.ignoreAP,direct:e.direct,noTrigger:ctx.fromPassive||e.unpreventable,ability:ctx.isAbility,range:ctx.range});events.push(...r.events);if(r.destroyed)ctx.killed.add(s.uid)}
    if(e.heal!=null){const amount=Math.max(0,Math.min(e.heal,(e.cap||s.hp)-s.hpNow));s.hpNow+=amount;events.push({type:'heal',target:s.uid,amount})}
    if(e.restoreAP!=null){
      const cap=Math.min(10,Math.max(s.ap,s.apNow)),gain=Math.max(0,Math.min(e.restoreAP,cap-s.apNow));s.apNow+=gain;events.push({type:'restoreAP',target:s.uid,amount:gain});
      const left=e.restoreAP-gain,heal=e.overflow==='heal'?Math.max(0,Math.min(left,s.hp-s.hpNow)):0;
      if(heal){s.hpNow+=heal;events.push({type:'heal',target:s.uid,amount:heal})}
    }
    if(e.buff)for(const [stat,n] of Object.entries(e.buff)){if(stat==='atk')s.roundBuff=(s.roundBuff||0)+n;events.push({type:'buff',target:s.uid,stat,amount:n})}
    if(e.stat)for(const [stat,n] of Object.entries(e.stat)){s[stat]=Math.max(0,(Number(s[stat])||0)+n);if(stat==='apNow'||stat==='epNow')s[stat]=Math.min(10,s[stat]);events.push({type:'stat',target:s.uid,stat,amount:n})}
    if(e.tempAP){const gain=Math.max(0,Math.min(e.tempAP,10-s.apNow));s.apNow+=gain;s.tempAP=(s.tempAP||0)+gain;events.push({type:'restoreAP',target:s.uid,amount:gain})}
    if(e.status){const applied=Status.add(s,e.status,{rounds:e.rounds||1,stacks:e.stacks||1,by:e.by?unit.uid:undefined,forceAlly:e.forceAlly,at:e.at?ctx.choices?.forced:undefined,src:unit,g});events.push({type:'status',target:s.uid,name:e.status,applied})}
    if(e.cleanse){Status.cleanse(s);events.push({type:'cleanse',target:s.uid})}
    if(e.tag){addTag(s,e.tag);events.push({type:'tag',target:s.uid,name:e.tag})}
    if(e.costMod!=null)s.costMod=e.costMod;
    if(e.coat)s.coat=e.coat;
    if(e.scrap){const p=g.players[s.owner];p.scrap=Math.min(10,p.scrap+e.scrap);events.push({type:'scrap',target:s.uid,amount:e.scrap})}
    if(e.reduceIncoming&&ctx.hit){const n=Math.min(e.reduceIncoming.max,s.epNow,ctx.hit.amount);if(n>0){s.epNow-=n;ctx.hit.amount-=n;events.push({type:'reduce',target:s.uid,amount:n})}}
    if(e.extraAttack)s.bonusAttacks=(s.bonusAttacks||0)+e.extraAttack;
    if(e.jump)s.jump=e.jump;
    if(ctx.hit&&e.negateAP){const n=Math.min(ctx.hit.amount,Phase.effectiveAP(s));ctx.hit.amount-=n;ctx.hit.noAP=true;events.push({type:'reduce',target:s.uid,amount:n})}
    if(ctx.hit&&e.reduceBy){const {n,min}=e.reduceBy;if(ctx.hit.amount>min){const d=Math.min(n,ctx.hit.amount-min);ctx.hit.amount-=d;events.push({type:'reduce',target:s.uid,amount:d})}}
    if(ctx.hit&&e.redirect){const amt=ctx.hit.amount;ctx.hit.amount=0;say(g,s.name+' takes the hit for '+ctx.hit.target.name+'.');events.push(...dealDamage(g,ctx.hit.source,s,{...ctx.hit.spec,amount:amt}).events)}
    if(e.nullifyOutOfReach&&ctx.hit&&ctx.moved?.has(s.uid)&&!reach(g,ctx.hit.source,s,ctx.hit.spec.range??1,ctx.hit.spec.std)){ctx.hit.amount=0;say(g,s.name+' slips out of range.');events.push({type:'dodge',target:s.uid})}
    if(e.execute&&g.units.includes(s)&&s.hpNow>0&&s.hpNow<e.execute.below){const r=dealDamage(g,unit,s,{amount:s.hpNow,direct:true,noTrigger:true});events.push(...r.events);if(r.destroyed){ctx.killed.add(s.uid);if(e.execute.scrap){const p=g.players[unit.owner];p.scrap=Math.min(10,p.scrap+e.execute.scrap)}}}
    if(e.pull){const to=unit.phase,from=s.phase,occ=g.units.find(x=>x.owner===s.owner&&x.uid!==s.uid&&x.phase===to);if(from!==to){if(occ)occ.phase=from;s.phase=to;s.movedRound=g.round;events.push({type:'move',target:s.uid,from,to});enterPhase(g,s)}}
    if(e.shift){
      const forced=s!==unit,opts=shiftOptions(g,s,e.shift,t,forced),want=forced?null:ctx.choices?.phase,to=e.shift.exact!=null?e.shift.exact:opts.includes(want)?want:Math.min(...opts);
      if(opts.includes(to)){events.push({type:'move',target:s.uid,from:s.phase,to});s.phase=to;s.movedRound=g.round;(ctx.moved||(ctx.moved=new Set())).add(s.uid);enterPhase(g,s)}
    }
    if(e.hazard){const phase=placeHazard(g,s,e.hazard,ctx.choices?.phase);events.push({type:'hazard',target:s.uid,phase,name:e.hazard.name||'Toxic Zone'})}
    if(e.recall){recall(g,s);events.push({type:'recall',target:s.uid})}
    if(e.salvage){const pl=g.players[s.owner];if(!s.armor&&pl.equipDiscard?.length){const k=pl.equipDiscard.pop(),it=Defs.items[k];s.armor=k;s.apNow+=it.classes.includes(s.class)?6:3;say(g,s.name+' salvages '+it.name+'.');events.push({type:'salvage',target:s.uid,item:k})}}
    if(e.cleanseOne&&s.status?.length){s.status.shift();events.push({type:'cleanse',target:s.uid})}
    if(e.reveal){const o=g.players[other(s.owner)];say(g,s.name+' reveals '+(o.hand.slice(0,e.reveal).map(c=>c.name).join(', ')||'no cards')+' from the opponent\'s hand.')}
    if(e.setRound)s[e.setRound]=g.round;
    if(e.millNullify&&ctx.hit){const o=g.players[other(s.owner)],card=o.deck.shift();if(card){o.discard.push(card);say(g,s.name+'\'s drone makes the opponent discard '+card.name+': the attack misses.');ctx.hit.amount=0;addTag(s,'untargetable');events.push({type:'dodge',target:s.uid})}}
    if(e.draw){const p=g.players[s.owner];for(let k=0;k<e.draw;k++)if(p.deck?.length&&p.hand.length<10){p.hand.push(p.deck.shift());events.push({type:'draw',target:s.uid})}}
    if(e.flag){s[e.flag]=!e.off}
    if(e.halveEP){s.epNow=Math.floor(s.epNow/2);s.bonusAttacks=0;events.push({type:'stat',target:s.uid,stat:'epNow',amount:0})}
    if(e.attackAction)markAttack(g,s);
    if(e.chainAttack){const x=weakestInReach(g,unit,t.uid);if(x){const r=dealDamage(g,unit,x,{amount:Phase.effectiveAttack(unit)+atkBonus(g,unit),std:true});events.push(...r.events)}}
    if(e.autoAttack){const x=weakestInReach(g,unit);if(x){markAttack(g,unit);const r=dealDamage(g,unit,x,{amount:Phase.effectiveAttack(unit)+atkBonus(g,unit)+(e.autoAttack.bonus||0),std:true});events.push(...r.events)}}
    if(e.burrow&&s.phase!==4&&!g.units.some(x=>x.owner===s.owner&&x.uid!==s.uid&&x.phase===4)){s.burrowFrom=s.phase;events.push({type:'move',target:s.uid,from:s.phase,to:4});s.phase=4;s.movedRound=g.round;Status.add(s,'burrowed',{rounds:2,g})}
    if(e.unburrow&&s.burrowFrom!=null){
      const free=p=>!g.units.some(x=>x.owner===s.owner&&x.uid!==s.uid&&x.phase===p),home=[s.burrowFrom,...[0,1,2,3,4].sort((a,b)=>Math.abs(a-s.burrowFrom)-Math.abs(b-s.burrowFrom))].find(free);
      Status.remove(s,'burrowed');s.burrowFrom=null;if(home!=null&&home!==s.phase){events.push({type:'move',target:s.uid,from:s.phase,to:home});s.phase=home;enterPhase(g,s)}
    }
    if(e.form){
      const f=ctx.forms?.[ctx.choices?.form]||ctx.forms?.[Object.keys(ctx.forms||{})[0]];
      if(f&&!s.form){
        s.form=ctx.forms[ctx.choices?.form]?ctx.choices.form:Object.keys(ctx.forms)[0];const d=f.delta;
        if(d.hp){s.hp=Math.max(1,s.hp+d.hp);s.hpNow=Math.max(1,Math.min(s.hp,s.hpNow+d.hp))}
        if(d.ap)s.apNow=Math.max(0,Math.min(10,s.apNow+d.ap));if(d.atk)s.atk=Math.max(0,s.atk+d.atk);
        if(d.ep)s.epNow=Math.max(0,Math.min(10,s.epNow+d.ep));if(d.sp)s.sp=Math.max(0,(Number(s.sp)||0)+d.sp);
        if(d.speed){const opts=shiftOptions(g,s,{max:Math.abs(d.speed),dir:d.speed>0?'accel':'decel'},null,false);if(opts.length){const to=d.speed>0?Math.min(...opts):Math.max(...opts);events.push({type:'move',target:s.uid,from:s.phase,to});s.phase=to;s.movedRound=g.round;enterPhase(g,s)}}
        events.push({type:'form',target:s.uid,name:s.form});
      }
    }
   }
  }
  return events;
}
// A passive's effects target the unit that owns it, the attacker, or the damaged unit. Damage from a passive never re-triggers passives.
Triggers.runner=(g,unit,p,ctx)=>{
  const subject=p.to==='attacker'?ctx.source:p.to==='victim'?ctx.target:p.to==='foe'?pickFoe(g,unit,ctx):p.to==='mover'?ctx.unit:unit;
  if(!subject)return [];
  if(/Damage$/.test(p.on))say(g,unit.name+' reacts.');
  return run(g,unit,p.effects,[subject],{fromPassive:true,hit:ctx});
};
root.RulesEffects={say,other,reach,atkBonus,weakestInReach,markAttack,destroy,dealDamage,run,shiftOptions,amountOf,startTurn,enterPhase,endTurnHazards,expireHazards,placeHazard};if(node)module.exports=root.RulesEffects;
})(typeof globalThis!=='undefined'?globalThis:this);
