const assert=require('node:assert/strict'),Actions=require('../dist/action-availability'),Engine=require('../dist/pvp-engine');
const unit=(owner,phase,extra={})=>({id:'dummy',uid:'u'+owner+phase,owner,phase,atk:4,hp:8,hpNow:8,ap:4,apNow:4,ep:5,epNow:10,status:[],...extra});
const game=(units,extra={})=>({stage:'play',turn:0,round:1,log:[],units,players:[0,1].map(()=>({hand:[],scrap:0,attacks:[],abilities:[],pilotBoostUsed:true,combatStarted:true})),...extra});
let u=unit(0,0),g=game([u,unit(1,4)]);assert.equal(Actions.standardTargets(g,u).length,0,'Distant enemies do not offer standard attack');
g.units[1].phase=1;assert.equal(Actions.standardTargets(g,u).length,1);Engine.apply(g,0,{type:'attack',attacker:u.uid,target:g.units[1].uid});
u.attacked=true;assert.equal(Actions.standardTargets(g,u).length,0);u.bonusAttacks=1;assert.equal(Actions.standardTargets(g,u).length,1);u.status=[{name:'frozen'}];assert.equal(Actions.standardTargets(g,u).length,0);
u=unit(0,2);g=game([u]);assert.equal(Actions.hasMoves(g,0),true,'Shifts count even without enemies');u.status=[{name:'bound'}];assert.equal(Actions.hasMoves(g,0),false,'No attacks, abilities, shifts, purchases or boost');
g.players[0].hand=[{cost:2}];g.players[0].scrap=1;assert.equal(Actions.hasMoves(g,0),false);g.players[0].scrap=2;assert.equal(Actions.hasMoves(g,0),true,'Affordable deployment counts');g.players[0].hand[0].freeDeploy=true;g.players[0].scrap=0;assert.equal(Actions.hasMoves(g,0),true,'Free deployments count');g.players[0].hand=[];
g.players[0].pilotBoostUsed=false;u.epNow=5;assert.equal(Actions.hasMoves(g,0),true,'Pilot EP restoration counts');u.epNow=10;assert.equal(Actions.hasMoves(g,0),false,'A boost with no effect is not a useful move');g.players[0].pilotBoostUsed=true;
g.players[0].combatStarted=false;g.players[0].scrap=100;assert.equal(Actions.hasMoves(g,0),true,'Purchasable attachments count');g.players[0].combatStarted=true;assert.equal(Actions.hasMoves(g,0),false,'Attachments cannot be purchased after combat');
g=game([0,1,2,3,4].map(i=>unit(0,i)));assert.equal(Actions.hasMoves(g,0),false,'A full field cannot shift into occupied phases');g.players[0].hand=[{cost:0}];assert.equal(Actions.hasMoves(g,0),false,'Full field prevents deployment');
g=game([unit(0,2,{id:'asset-leafeon',epNow:10,status:[]})]);assert.equal(Actions.hasMoves(g,1),false,'Inactive player never gets a no-moves query as actionable');g.stage='finished';assert.equal(Actions.hasMoves(g,0),false);
g=game([unit(0,2,{id:'asset-lugia',status:[{name:'entangled'}],epNow:5})]);assert.equal(Actions.hasMoves(g,0),true,'Self-targeted abilities count without enemies');g.units[0].epNow=0;assert.equal(Actions.hasMoves(g,0),false,'Unaffordable abilities do not count');
// Queries must never mutate state or spend resources.
const before=JSON.stringify(g);Actions.hasMoves(g,0);Actions.standardTargets(g,g.units[0]);assert.equal(JSON.stringify(g),before);
console.log('Legal targets, bonus attacks, blockers, deployment, shifts, pilot boosts, attachments, full fields and read-only queries passed.');
