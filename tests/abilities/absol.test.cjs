const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Precognitive Shield: an attack that would reach HP makes Absol shift 1 phase toward Phase 1 first; out of the attacker's range = nullified. Once per turn.
let a=make('absol'),t=foe({phase:3,apNow:0}),g=game(a,t);assert.equal(a.phase,2);
let r=Fx.dealDamage(g,t,a,{amount:9,std:true});assert.deepEqual([a.phase,r.amount,a.hpNow],[1,0,a.hp]);   // 3 -> 2 away: out of a standard attack's reach
r=Fx.dealDamage(g,t,a,{amount:9,std:true});assert.equal(a.hpNow,a.hp-3);   // same turn: already used, damage lands (AP 7 minus 1 for Phase 2 = 6 soaked)
a=make('absol');t=foe({phase:3,apNow:0});g=game(a,t);g.turn=0;Fx.dealDamage(g,t,a,{amount:9,std:true});assert.equal(a.phase,1);g.turn=1;Fx.dealDamage(g,t,a,{amount:9,std:true});assert.equal(a.phase,0);   // a new turn resets it: it shifts again
a=make('absol');t=foe({phase:3,class:'Aerial'});g=game(a,t);r=Fx.dealDamage(g,t,a,{amount:9,std:true});assert.deepEqual([a.phase,r.amount>0],[1,true]);   // Aerial reaches any phase
a=make('absol');t=foe({phase:4});g=game(a,t);r=Fx.dealDamage(g,t,a,{amount:9,range:3,ability:true});assert.equal(r.amount>0,true);   // a 3-range ability still reaches from 4 to 1
a=make('absol');t=foe({phase:3});g=game(a,make('breloom',{owner:0,phase:1}),t);r=Fx.dealDamage(g,t,a,{amount:9,std:true});assert.deepEqual([a.phase,r.amount>0],[2,true]);   // lane taken: cannot shift
a=make('absol');t=foe({phase:3});g=game(a,t);r=Fx.dealDamage(g,t,a,{amount:5,std:true});assert.deepEqual([a.phase,a.hpNow],[2,a.hp]);   // AP soaks it all: HP not at risk, no shift
// Unavoidable Disaster: any phase, 4 direct damage; from Phase 1 an extra attack; not in consecutive rounds
a=make('absol',{phase:0});t=foe({phase:4,apNow:9,hp:20,hpNow:20});g=game(a,t);assert.deepEqual(Abilities.targets(g,a,2),[t.uid]);
use(g,a,2);assert.deepEqual([a.epNow,t.hpNow,t.apNow,a.bonusAttacks],[4,16,9,1]);
g.round=2;a.epNow=8;g.players[0].abilities=[];assert.equal(Abilities.canUse(g,a,2).reason,'Cannot be used in consecutive rounds.');
g.round=3;assert.equal(Abilities.canUse(g,a,2).ok,true);
a=make('absol');t=foe({phase:4,hp:20,hpNow:20});g=game(a,t);use(g,a,2);assert.ok(!a.bonusAttacks);   // not in Phase 1: no extra attack
assert.match(Abilities.canUse(g,a,1).reason,/Passive/);
console.log('Absol: precognitive shift, nullified attacks, disaster and consecutive-round limit passed.');
