// Batch C as the PvP engine applies it: reactions on standard attacks, redirects, temporary AP, start-of-turn zones, movement bookkeeping.
const {assert,make,foe,mechs}=require('./helpers.cjs');
const {create,apply}=require('../../dist/pvp-engine.js');
const start=(turn,...units)=>{const g=create(mechs.slice(0,8).map(c=>({...c})),()=>0.5);g.stage='play';g.turn=turn;g.units=units;return g};
const act=(g,who,a)=>apply(g,who,a),cur=(g,u)=>g.units.find(x=>x.uid===u.uid);
const hitter=o=>make('breloom',{owner:0,phase:2,hp:30,hpNow:30,apNow:0,...o});

// Pikachu's counter fires on a standard attack through the engine
let pika=make('pikachu',{owner:1,phase:0}),att=hitter({phase:0});let g=start(0,att,pika);
g=act(g,0,{type:'attack',attacker:att.uid,target:pika.uid});assert.deepEqual([cur(g,att).hpNow,cur(g,pika).epNow],[28,3]);
// Dragonite takes the hit for a friend within range
let drag=make('dragonite',{owner:1,phase:0}),friend=make('zangoose',{owner:1,phase:1,apNow:0}),att2=hitter({phase:1});g=start(0,att2,drag,friend);
g=act(g,0,{type:'attack',attacker:att2.uid,target:friend.uid});assert.deepEqual([cur(g,friend).hpNow,cur(g,drag).epNow,g.players[1].scrap],[friend.hp,2,2]);
// Tyranitar's armor shrugs off one early-phase attack, Manectric's discharge hits back
let ty=make('tyranitar',{owner:1,phase:3}),att3=hitter({phase:2});g=start(0,att3,ty);g=act(g,0,{type:'attack',attacker:att3.uid,target:ty.uid});assert.deepEqual([cur(g,ty).apNow,cur(g,ty).epNow],[10,4]);
// Gardevoir's temporary AP is removed when the round ends
let gv=make('gardevoir',{apNow:5}),dummy=foe({phase:4});g=start(0,gv,dummy);g=act(g,0,{type:'ability',attacker:gv.uid,slot:2,targets:[]});assert.equal(cur(g,gv).apNow,7);
g=act(g,0,{type:'end'});assert.equal(cur(g,gv).apNow,7);g=act(g,1,{type:'end'});assert.deepEqual([cur(g,gv).apNow,cur(g,gv).tempAP,cur(g,gv).tags],[5,0,[]]);
// Pikachu's storm zone bites at the start of the victim's turn, not at the end of it
let pk=make('pikachu',{owner:0,phase:2}),vic=foe({phase:4,hp:20,hpNow:20});g=start(0,pk,vic);
g=act(g,0,{type:'ability',attacker:pk.uid,slot:2,targets:[],choices:{phase:4}});assert.equal(g.hazards[0].when,'start');
g=act(g,0,{type:'end'});assert.equal(cur(g,vic).hpNow,19);g=act(g,1,{type:'end'});assert.equal(cur(g,vic).hpNow,19);   // start of P2's turn only
// Shifting counts as moving for Manectric's surge
let man=make('manectric',{phase:1}),dummy2=foe({phase:1,apNow:0});g=start(0,man,dummy2);g=act(g,0,{type:'shift',attacker:man.uid,phase:2});assert.equal(cur(g,man).movedRound,1);
g=act(g,0,{type:'shift',attacker:man.uid,phase:1});g=act(g,0,{type:'ability',attacker:man.uid,slot:2,targets:[dummy2.uid]});assert.equal(cur(g,man).phase,1);   // moved this round: no jump to Phase 1
// Tyranitar's execute through the ability action
let t2=make('tyranitar',{phase:3}),weak=foe({phase:4,hp:30,hpNow:16,apNow:0});g=start(0,t2,weak);g=act(g,0,{type:'ability',attacker:t2.uid,slot:1,targets:[weak.uid]});assert.deepEqual([g.units.length,g.players[0].scrap,g.players[0].vp],[1,2,2]);
console.log('Engine hooks C: counters, redirects, temp AP, start-of-turn zones and movement bookkeeping passed.');
