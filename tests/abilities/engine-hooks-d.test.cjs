// Batch D as the PvP engine applies it: attack-replacing abilities, Eco-Blade, Hyper Kick, start-of-turn effects, burrowing, choices.
const {assert,make,foe,mechs}=require('./helpers.cjs');
const {create,apply}=require('../../dist/pvp-engine.js');
const start=(turn,...units)=>{const g=create(mechs.slice(0,8).map(c=>({...c})),()=>0.5);g.stage='play';g.turn=turn;g.units=units;return g};
const act=(g,who,a)=>apply(g,who,a),cur=(g,u)=>g.units.find(x=>x.uid===u.uid);
const dummy=o=>foe({phase:1,apNow:0,hp:40,hpNow:40,...o});

// Infernape's barrage uses up the phase's attack, so no standard attack follows
let inf=make('infernape',{phase:0}),t=dummy({phase:0}),g=start(0,inf,t);
g=act(g,0,{type:'ability',attacker:inf.uid,slot:1,targets:[]});assert.equal(cur(g,t).hpNow,33);
assert.throws(()=>act(g,0,{type:'attack',attacker:inf.uid,target:t.uid}),/legal attacker/);
// ... and an ability-then-attack in another phase is unaffected; a unit that already attacked cannot use it
let h2=make('hitmonchan',{phase:1}),t2=dummy({phase:1}),g2=start(0,h2,t2);g2=act(g2,0,{type:'attack',attacker:h2.uid,target:t2.uid});
assert.throws(()=>act(g2,0,{type:'ability',attacker:h2.uid,slot:1,targets:[t2.uid]}),/Already attacked/);
// Eco-Blade: next standard attack gets +1 unblockable damage; with exactly 0 AP +3 ATK too
let leaf=make('leafeon',{phase:0,apNow:0}),t3=dummy({phase:0,apNow:9});g=start(0,leaf,t3);g=act(g,0,{type:'ability',attacker:leaf.uid,slot:2,targets:[]});
g=act(g,0,{type:'attack',attacker:leaf.uid,target:t3.uid});assert.equal(cur(g,t3).apNow+cur(g,t3).hpNow,9+40-(5+3)-1);assert.deepEqual(cur(g,leaf).tags,[]);   // ATK 5+3 into AP, then 1 direct to HP
// Hyper Kick: after the standard attack Hitmonlee steps over and attacks again; the attack slot recorded is the original phase
let lee=make('hitmonlee',{phase:2}),t4=dummy({phase:2}),t5=dummy({phase:1});g=start(0,lee,t4,t5);g=act(g,0,{type:'attack',attacker:lee.uid,target:t4.uid});
assert.deepEqual([cur(g,lee).phase,cur(g,lee).bonusAttacks,g.players[0].attacks],[1,1,[2]]);g=act(g,0,{type:'attack',attacker:lee.uid,target:t5.uid});assert.equal(cur(g,t5).hpNow<40,true);
// Start-of-turn effects through the end action: Ho-Oh heals, Leafeon pays to heal
let ho=make('ho-oh',{owner:1,phase:0,hpNow:5}),lf=make('leafeon',{owner:1,phase:1,hpNow:5}),mine=make('breloom',{owner:0,phase:2});g=start(0,mine,ho,lf);g=act(g,0,{type:'end'});
assert.deepEqual([cur(g,ho).hpNow,cur(g,lf).hpNow,cur(g,lf).epNow],[6,7,4]);
// Sandslash burrows (untargetable), resurfaces at the start of its next turn and ambushes
let sand=make('sandslash',{phase:2,epNow:4}),e1=dummy({owner:1,phase:1}),e2=dummy({owner:1,phase:3});g=start(0,sand,e1,e2);
g=act(g,0,{type:'ability',attacker:sand.uid,slot:1,targets:[]});assert.equal(cur(g,sand).phase,4);
g=act(g,0,{type:'end'});assert.throws(()=>act(g,1,{type:'attack',attacker:e1.uid,target:sand.uid}),/legal attacker/);
g=act(g,1,{type:'end'});assert.deepEqual([cur(g,sand).phase,cur(g,sand).burrowFrom,cur(g,sand).attacked,g.units.some(u=>u.owner===1&&u.hpNow<40)],[2,null,true,true]);
// Deoxys: choices travel with the ability action; backlash at the end of the round
let deo=make('deoxys',{phase:1}),far=dummy({phase:4});g=start(0,deo,far);g=act(g,0,{type:'ability',attacker:deo.uid,slot:2,targets:[],choices:{form:'attack'}});assert.deepEqual([cur(g,deo).form,cur(g,deo).atk],['attack',10]);
let deo2=make('deoxys',{phase:1}),far2=dummy({phase:4});g=start(0,deo2,far2);g=act(g,0,{type:'ability',attacker:deo2.uid,slot:1,targets:[]});g=act(g,0,{type:'end'});g=act(g,1,{type:'end'});assert.deepEqual([cur(g,deo2).hpNow,cur(g,deo2).apNow],[5,2]);
// Blastoise draws from the player's deck
let bl=make('blastoise',{phase:3}),g6=start(0,bl,dummy({phase:4}));g6.players[0].deck=[{id:'top'},{id:'next'}];g6.players[0].hand=[];g6=act(g6,0,{type:'ability',attacker:bl.uid,slot:2,targets:[]});assert.deepEqual([g6.players[0].hand.map(c=>c.id),g6.players[0].deck.length],[['top'],1]);
console.log('Engine hooks D: attack-replacing abilities, eco-blade, hyper kick, start-of-turn, burrow, forms and draw passed.');
