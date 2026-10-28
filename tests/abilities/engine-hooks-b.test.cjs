// Batch B as the PvP engine applies it: beguiled attackers, slow/bind, damage over time, hazard lanes, recall and free redeploy.
const {assert,make,foe,mechs,Status}=require('./helpers.cjs');
const {create,apply}=require('../../dist/pvp-engine.js');
const start=(turn,...units)=>{const g=create(mechs.slice(0,8).map(c=>({...c})),()=>0.5);g.stage='play';g.turn=turn;g.units=units;return g};
const act=(g,who,a)=>apply(g,who,a),cur=(g,u)=>g.units.find(x=>x.uid===u.uid);

// Beguile: a forced attacker must hit an ally if one is in reach; with no ally it may hit enemies, but never the beguiler
let sal=make('salazzle',{phase:2}),victim=make('breloom',{owner:1,phase:2,apNow:0});Status.add(victim,'beguiled',{by:sal.uid,forceAlly:true});
let friend=make('zangoose',{owner:1,phase:3,hp:30,hpNow:30,apNow:0}),g=start(1,sal,victim,friend);
assert.throws(()=>act(g,1,{type:'attack',attacker:victim.uid,target:sal.uid}),/legal attacker/);
g=act(g,1,{type:'attack',attacker:victim.uid,target:friend.uid});assert.ok(cur(g,friend).hpNow<30);
let lone=make('breloom',{owner:1,phase:2,apNow:0});Status.add(lone,'beguiled',{by:sal.uid,forceAlly:true});const other=make('lugia',{owner:0,phase:2,hp:30,hpNow:30,apNow:0});
g=start(1,sal,lone,other);assert.throws(()=>act(g,1,{type:'attack',attacker:lone.uid,target:sal.uid}),/legal attacker/);g=act(g,1,{type:'attack',attacker:lone.uid,target:other.uid});assert.ok(cur(g,other).hpNow<30);
// friendly fire that kills scores for the opponent
let weak=make('zangoose',{owner:1,phase:3,hpNow:1,apNow:0});victim=make('breloom',{owner:1,phase:2});Status.add(victim,'beguiled',{by:sal.uid,forceAlly:true});g=start(1,sal,victim,weak);
g=act(g,1,{type:'attack',attacker:victim.uid,target:weak.uid});assert.deepEqual([g.units.includes(cur(g,weak)||0),g.players[0].vp,g.players[1].vp],[false,2,0]);
// Slowed cannot accelerate; Bound cannot move at all
let s1=make('breloom',{owner:0,phase:2});Status.add(s1,'slowed',{rounds:3});g=start(0,s1);
assert.throws(()=>act(g,0,{type:'shift',attacker:s1.uid,phase:1}),/slowed/);g=act(g,0,{type:'shift',attacker:s1.uid,phase:3});assert.equal(cur(g,s1).phase,3);
let b1=make('breloom',{owner:0,phase:2});Status.add(b1,'bound');g=start(0,b1);assert.throws(()=>act(g,0,{type:'shift',attacker:b1.uid,phase:3}),/bound/);
let d1=make('breloom',{owner:0,phase:2});Status.add(d1,'dazed');g=start(0,d1,foe({phase:2}));assert.throws(()=>act(g,0,{type:'attack',attacker:d1.uid,target:g.units[1].uid}),/dazed/);
// Damage over time lands at the start of the victim's turn
let sick=make('breloom',{owner:1,phase:2,hpNow:6,apNow:4});Status.add(sick,'toxic',{rounds:2});Status.add(sick,'corrosion',{rounds:2,stacks:2});g=start(0,sick,make('lugia',{owner:0,phase:4}));
g=act(g,0,{type:'end'});assert.deepEqual([cur(g,sick).hpNow,cur(g,sick).apNow],[3,3]);   // toxic -1 HP -1 AP, corrosion 2 direct
g=act(g,1,{type:'end'});assert.equal(cur(g,sick).status.find(s=>s.name==='toxic').rounds,1);   // ticked at the end of its own turn
// Hazard lane: hits a Mech ending its turn there and one that moves in; expires after 2 rounds
let goodra=make('goodra',{phase:3}),inside=make('breloom',{owner:1,phase:4,hp:20,hpNow:20,apNow:9});g=start(0,goodra,inside);
g=act(g,0,{type:'ability',attacker:goodra.uid,slot:2,targets:[],choices:{phase:4}});assert.equal(g.hazards[0].phase,4);
g=act(g,0,{type:'end'});g=act(g,1,{type:'end'});assert.deepEqual([cur(g,inside).hpNow,cur(g,inside).apNow],[18,9]);
let walker=make('zangoose',{owner:1,phase:2,hp:20,hpNow:20});g=start(1,goodra,walker);g.hazards=[{phase:3,owner:0,dmg:2,rounds:2,by:goodra.uid,name:'Toxic Zone'}];
g=act(g,1,{type:'shift',attacker:walker.uid,phase:3});assert.equal(cur(g,walker).hpNow,18);
g=act(g,1,{type:'end'});assert.equal(cur(g,walker).hpNow,16);assert.equal(g.hazards.length,1);   // ends its turn there too; that ended round 1 (2 -> 1 rounds left)
g=act(g,0,{type:'end'});g=act(g,1,{type:'end'});assert.equal(g.hazards.length,0);   // round 2 over: expired
// Beedrill: Rear-Barb Strike sends it home; it redeploys for free with its printed stats
let bee=make('beedrill',{phase:0,atk:9,armor:'thermal'}),prey=make('lugia',{owner:1,phase:1,hp:30,hpNow:30,apNow:0});bee.print={atk:5,hp:4,ap:4,ep:3};g=start(0,bee,prey);
g=act(g,0,{type:'ability',attacker:bee.uid,slot:2,targets:[prey.uid]});assert.ok(!cur(g,bee));
const back=g.players[0].hand.find(c=>c.id==='asset-beedrill');assert.deepEqual([back.freeDeploy,back.atk,back.armor],[true,5,0]);
g.players[0].scrap=0;g=act(g,0,{type:'deploy',id:'asset-beedrill',phase:0});const again=g.units.find(x=>x.id==='asset-beedrill');
assert.deepEqual([g.players[0].scrap,again.freeDeploy,again.atk,again.hp,again.epNow],[0,false,5,4,3]);
assert.equal(g.players[0].hand.some(c=>c.id==='asset-beedrill'),false);
console.log('Engine hooks B: beguile, slow, bind, daze, DoT, hazard lanes, recall and free redeploy passed.');
