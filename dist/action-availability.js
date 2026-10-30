/* Read-only legal-action queries, shared by solo and multiplayer UI. */
(function(root){
'use strict';const node=typeof module!=='undefined'&&module.exports;
const A=node?require('./rules/abilities'):root.Abilities,S=node?require('./rules/status'):root.RulesStatus,D=node?require('./rules/card-defs'):root.CardDefs;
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
root.GameActions={standardTargets,shifts,hasMoves};if(node)module.exports=root.GameActions;
})(typeof globalThis!=='undefined'?globalThis:this);
