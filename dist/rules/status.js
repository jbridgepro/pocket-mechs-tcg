(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Defs=node?require('./card-defs.js'):root.CardDefs;
// Statuses live on unit.status as {name,rounds,stacks,by?,forceAlly?}. Duration counts the victim's own turns:
// it drops at the end of that player's turn, so "1 round" covers their next turn.
const immunities={thermal:['overheated','burned'],hydro:['corrosion','drenched','toxic','toxin'],cryo:['frozen','slowed']};
const blockers={attack:['frozen','burned','dazed'],ability:['frozen','bound'],move:['bound']};
// g is optional: with it, an allied Mech's aura (Ho-Oh) can grant immunity too.
const immune=(u,name,g)=>(immunities[u.armor]||[]).includes(name)||!!u.immune?.includes(name)||!!u.tags?.includes('statusImmune')||(Defs.get(u.id)?.passives||[]).some(p=>p.immuneAll&&p.immuneAll(u))
  ||!!g?.units.some(x=>x.owner===u.owner&&x.uid!==u.uid&&(Defs.get(x.id)?.passives||[]).some(p=>p.auraImmune&&p.auraImmune(x,u)));
const get=(u,name)=>u.status?.find(s=>s.name===name);
const has=(u,name)=>!!get(u,name);
// The status that stops this kind of action ('attack' | 'ability' | 'move'), or undefined.
const blocker=(u,kind)=>blockers[kind].find(n=>has(u,n));
function add(u,name,{rounds=1,stacks=1,by,forceAlly,g}={}){
  if(immune(u,name,g))return false;
  const list=u.status||(u.status=[]),s=list.find(x=>x.name===name);
  if(s){s.rounds=Math.max(s.rounds,rounds);s.stacks+=stacks;if(by)s.by=by;if(forceAlly)s.forceAlly=true}else list.push({name,rounds,stacks,...(by?{by}:{}),...(forceAlly?{forceAlly:true}:{})});
  return true;
}
const remove=(u,name)=>{if(u.status)u.status=u.status.filter(s=>s.name!==name)};
function cleanse(u){u.status=[];if(u.roundBuff<0)u.roundBuff=0}
function tick(units,owner){for(const u of units)if(u.owner===owner&&u.status)u.status=u.status.map(s=>({...s,rounds:s.rounds-1})).filter(s=>s.rounds>0)}
root.RulesStatus={immune,get,has,blocker,add,remove,cleanse,tick};if(node)module.exports=root.RulesStatus;
})(typeof globalThis!=='undefined'?globalThis:this);
