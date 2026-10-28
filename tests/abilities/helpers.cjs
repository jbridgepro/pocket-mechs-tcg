const fs=require('fs'),path=require('path');
const Fx=require('../../dist/rules/effects.js'),Abilities=require('../../dist/rules/abilities.js'),Status=require('../../dist/rules/status.js'),Triggers=require('../../dist/rules/triggers.js'),Phase=require('../../dist/deploy-policy.js');
const mechs=eval(fs.readFileSync(path.join(__dirname,'../../dist/asset-mechs.js'),'utf8').replace(/^const /,'var ')+';assetMechs');
let n=0;
// Real card stats; phase defaults to the printed Speed Phase so no phase penalty applies.
const make=(id,o={})=>{const c=mechs.find(x=>x.id==='asset-'+id);if(!c)throw Error('no card '+id);return {...c,uid:id+'#'+(++n),owner:0,phase:c.speed-1,printedPhase:c.speed,hpNow:c.hp,apNow:c.ap,epNow:c.ep,roundBuff:0,attacked:false,...o}};
const foe=(o={})=>({uid:'foe#'+(++n),id:'dummy',name:'Dummy',class:'Combat',owner:1,phase:2,printedPhase:(o.phase??2)+1,speed:(o.phase??2)+1,atk:4,hp:10,hpNow:10,ap:6,apNow:6,ep:5,epNow:5,sp:3,roundBuff:0,attacked:false,...o});
const game=(...units)=>({stage:'play',round:1,turn:0,log:[],units,players:[0,1].map(()=>({vp:0,scrap:0,discard:[],hand:[],deck:[],abilities:[],pilot:'Crimson'}))});
// Use an ability as if on a fresh phase (clears the one-ability-per-phase limit first).
const use=(g,u,slot,ids=[],choices={})=>{const a=Abilities.get(u,slot);g.players[u.owner].abilities=[];if(!ids.length&&a.target!=='self'&&a.count!=='all')ids=Abilities.targets(g,u,slot).slice(0,1);return Abilities.resolve(g,u,slot,ids,choices)};
module.exports={...require('node:assert/strict'),assert:require('node:assert/strict'),Fx,Abilities,Status,Triggers,Phase,make,foe,game,use,mechs};
