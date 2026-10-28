const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Static Discharge: when an attack would damage AP, pay 4 EP: that AP damage is negated and the attacker takes 3. Once per round.
let m=make('manectric',{phase:1}),a=foe({phase:1,apNow:6,hp:20,hpNow:20}),g=game(m,a);
let r=Fx.dealDamage(g,a,m,{amount:6,std:true});assert.deepEqual([m.apNow,m.hpNow,m.epNow,a.apNow,r.amount],[4,4,4,3,2]);   // 4 AP damage negated, the other 2 go straight to HP; AP untouched
m=make('manectric',{phase:1});g=game(m,a=foe({phase:1,apNow:6}));r=Fx.dealDamage(g,a,m,{amount:7,std:true});assert.deepEqual([m.hpNow,m.apNow],[m.hp-3,4]);   // 4 AP damage negated, 3 to HP
m=make('manectric',{phase:1});g=game(m,a=foe({phase:1,apNow:9}));Fx.dealDamage(g,a,m,{amount:3,std:true});const ep=m.epNow;Fx.dealDamage(g,a,m,{amount:3,std:true});assert.equal(m.epNow,ep);assert.ok(m.apNow<4);   // second hit the same round: normal
g.round=2;a.apNow=9;m.apNow=4;Fx.dealDamage(g,a,m,{amount:3,std:true});assert.equal(m.epNow,ep-4);   // next round it works again
m=make('manectric',{phase:1,epNow:3});g=game(m,a=foe({phase:1}));Fx.dealDamage(g,a,m,{amount:3,std:true});assert.ok(m.apNow<4||m.hpNow<m.hp);assert.equal(m.epNow,3);   // 3 EP: cannot pay
m=make('manectric',{phase:1,apNow:0});g=game(m,a=foe({phase:1}));Fx.dealDamage(g,a,m,{amount:3,std:true});assert.equal(m.epNow,8);   // no AP to protect
// Thunderbolt Surge: 7 damage ignoring up to 4 AP; Phase 1 if it has not moved this round
m=make('manectric');const t=foe({phase:1,apNow:6,hp:20,hpNow:20});g=game(m,t);assert.equal(m.phase,1);use(g,m,2);
assert.deepEqual([m.epNow,t.apNow,t.hpNow,m.phase],[5,4,15,0]);   // AP 6 (-0) ignores 4: 2 absorbed, 5 to HP
m=make('manectric',{movedRound:1});g=game(m,foe({phase:1}));use(g,m,2);assert.equal(m.phase,1);   // already moved this round
m=make('manectric');g=game(m,foe({phase:1}),make('breloom',{owner:0,phase:0}));use(g,m,2);assert.equal(m.phase,1);   // Phase 1 lane taken
m=make('manectric');g=game(m,foe({phase:1,apNow:0}));use(g,m,2);assert.equal(g.units[1].hpNow,3);   // 7 straight through
assert.match(Abilities.canUse(g,m,1).reason,/Passive/);
console.log('Manectric: static discharge, once per round and surge passed.');
