/* Read-only legal-action queries, shared by solo and multiplayer UI. */
(function(root){
'use strict';const node=typeof module!=='undefined'&&module.exports;
const A=node?require('./rules/abilities'):root.Abilities,S=node?require('./rules/status'):root.RulesStatus,D=node?require('./rules/card-defs'):root.CardDefs,P=node?require('./deploy-policy'):root.DeployPolicy;
function standardTargets(g,u){
 if(!u||u.hpNow<=0||S.blocker(u,'attack')||u.statuses?.includes('stunned'))return [];
 const p=g.players[u.owner];if((u.attacked||(p.attacks||[]).includes(u.phase))&&!(u.bonusAttacks>0))return [];
 const reachable=g.units.filter(t=>t.hpNow>0&&t.uid!==u.uid&&A.reach(g,u,t,1,true));
 const forced=S.get(u,'confused')?.at,forcedTarget=reachable.find(t=>t.uid===forced);
 const ally=S.get(u,'beguiled')?.forceAlly&&reachable.some(t=>t.owner===u.owner);
 return reachable.filter(t=>(forcedTarget?t.uid===forcedTarget.uid:ally?t.owner===u.owner:t.owner!==u.owner)&&A.canTarget(g,u,t,true));
}
function shifts(g,u){if(S.blocker(u,'move'))return [];return [0,1,2,3,4].filter(phase=>phase!==u.phase&&Math.abs(phase-u.phase)<=Math.max(1,u.jump||0)&&(!S.has(u,'slowed')||phase>u.phase)&&!g.units.some(t=>t.owner===u.owner&&t.uid!==u.uid&&t.phase===phase))}
function hasMoves(g,who,{solo=false,pilotBoostUsed=false,customAbility}={}){
 if(g.stage!=='play'||g.turn!==who)return false;
 const p=g.players[who],units=g.units.filter(u=>u.owner===who&&u.hpNow>0);
 if(units.length<5&&[0,1,2,3,4].some(i=>!units.some(u=>u.phase===i))&&(p.hand||[]).some(c=>p.scrap>=(c.freeDeploy?0:Number(c.cost)||0)))return true;
 if(units.some(u=>standardTargets(g,u).length||shifts(g,u).length||A.list(u).some((_,i)=>A.canUse(g,u,i+1).ok)||customAbility?.(u)))return true;
 if(!(solo?pilotBoostUsed:p.pilotBoostUsed)&&units.some(u=>u.epNow<10))return true;
 if(!solo&&!p.combatStarted&&units.some(u=>Object.entries(D.market).some(([id,item])=>!u[item.kind]&&(item.kind==='support'&&(p.freeDrones||[]).includes(id)||p.scrap>=item.cost))))return true;
 return false;
}
// Advisory suggestions. Never alter the live match or claim a move is optimal.
function reasonableMoves(g,who,{solo=false,pilotBoostUsed=false}={}){
 if(g.stage!=='play'||g.turn!==who)return [];
 const p=g.players[who],units=g.units.filter(u=>u.owner===who&&u.hpNow>0),out=[];
 const attackable=(game,u)=>standardTargets(game,u).some(t=>t.owner!==who)&&P.effectiveAttack(u)+A.atkBonus(game,u)>0;
 const attacking=units.find(u=>attackable(g,u));if(attacking)out.push(`Attack with ${attacking.name}.`);
 const card=units.length<5&&(p.hand||[]).find(c=>p.scrap>=(c.freeDeploy?0:Number(c.cost)||0));if(card)out.push(`Deploy ${card.name}.`);
 ability:for(const u of units)for(let slot=1;slot<=A.list(u).length;slot++){
  if(!A.canUse(g,u,slot).ok)continue;
  const a=A.get(u,slot),ids=A.targets(g,u,slot),sets=a.target==='self'||a.count==='all'?[[]]:ids.map(id=>[id]);
  for(const targets of sets){const questions=A.questions(g,u,slot,targets);let options=[{}];for(const q of questions)options=options.flatMap(ch=>q.options.slice(0,4).map(o=>({...ch,[q.key]:o.value}))).slice(0,16);
   for(const choices of options){try{const copy=JSON.parse(JSON.stringify(g)),v=copy.units.find(x=>x.uid===u.uid);const before=A.score(copy,who),ep=v.epNow;A.resolve(copy,v,slot,targets,choices);if(A.score(copy,who)+0.1*(ep-v.epNow)>before+0.01){out.push(`Use ${a.name} with ${u.name}.`);break ability}}catch{}}
  }
 }
 const moving=units.find(u=>shifts(g,u).some(phase=>{const v={...u,phase},copy={...g,units:g.units.map(x=>x===u?v:x)};return P.effectiveAttack(v)>P.effectiveAttack(u)||P.effectiveAP(v)>P.effectiveAP(u)||(!attackable(g,u)&&attackable(copy,v))}));if(moving)out.push(`Shift ${moving.name} to improve its stats or reach a target.`);
 if(!(solo?pilotBoostUsed:p.pilotBoostUsed)&&units.some(u=>u.epNow<10))out.push('Restore EP with your pilot boost.');
 if(!solo&&!p.combatStarted){const host=units.find(u=>Object.entries(D.market).some(([id,item])=>!u[item.kind]&&(item.kind==='support'&&(p.freeDrones||[]).includes(id)||p.scrap>=item.cost)));if(host)out.push(`Attach support or armor to ${host.name}.`)}
 return out.slice(0,4);
}
root.GameActions={standardTargets,shifts,hasMoves,reasonableMoves};if(node)module.exports=root.GameActions;
})(typeof globalThis!=='undefined'?globalThis:this);
