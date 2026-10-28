// Loads the scripts the way index.html does (same order, browser globals, no require) and runs a status-applying ability.
// Node's require hides load-order mistakes; this catches them.
const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const dist=path.join(__dirname,'../dist'),html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const srcs=[...html.matchAll(/<script src="\/([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]).filter(f=>/^(deploy-policy|rules\/|pvp-engine)/.test(f));
assert.ok(srcs.includes('rules/status.js')&&srcs.indexOf('rules/card-defs.js')<srcs.indexOf('rules/status.js'),'card-defs.js must load before status.js: '+srcs);
const ctx={};ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of srcs)vm.runInContext(fs.readFileSync(path.join(dist,f),'utf8'),ctx,{filename:f});
const {Abilities,RulesStatus}=ctx,mk=(o)=>({uid:Math.random()+'',id:'dummy',name:'D',class:'Combat',owner:0,phase:2,printedPhase:3,hp:10,hpNow:10,ap:5,apNow:5,ep:5,epNow:5,atk:5,roundBuff:0,...o});
const art=mk({id:'asset-articuno',name:'Articuno'}),t=mk({owner:1}),g={stage:'play',round:1,turn:0,log:[],units:[art,t],players:[0,1].map(()=>({vp:0,scrap:0,discard:[],hand:[],abilities:[]}))};
Abilities.resolve(g,art,1,[t.uid]);assert.ok(RulesStatus.has(t,'frozen'),'status applied through browser-style globals');
console.log('Script order: scripts load in index.html order and statuses apply through browser globals.');
