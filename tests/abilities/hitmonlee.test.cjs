const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Hyper Kick: after its standard attack lands, 3 EP: step to an adjacent phase and attack again
let h=make('hitmonlee',{phase:2}),t=foe({phase:2,apNow:0,hp:30,hpNow:30}),g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,std:true});assert.deepEqual([h.phase,h.epNow,h.bonusAttacks],[1,1,1]);
h=make('hitmonlee',{phase:2,epNow:2});g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,std:true});assert.deepEqual([h.phase,h.bonusAttacks],[2,undefined]);
h=make('hitmonlee',{phase:2});g=game(h,t,make('breloom',{owner:0,phase:1}),make('zangoose',{owner:0,phase:3}));Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.phase,2);   // boxed in: no kick, no EP spent
assert.equal(h.epNow,4);
h=make('hitmonlee');g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,ability:true});assert.equal(h.epNow,4);   // standard attacks only
h=make('hitmonlee');g=game(h,t);Fx.dealDamage(g,t,h,{amount:3,std:true});assert.equal(h.epNow,4);
h=make('hitmonlee');g=game(h,t);Fx.dealDamage(g,h,t,{amount:1,std:true});Fx.dealDamage(g,h,t,{amount:1,std:true});assert.equal(h.epNow,1);   // once per round
// Stretch Strike: +1 ATK attack up to 2 phases away; counts as its attack; once per round
h=make('hitmonlee',{phase:1});const far=foe({phase:3,apNow:0,hp:30,hpNow:30}),out=foe({phase:4});g=game(h,far,out);assert.deepEqual(Abilities.targets(g,h,2),[far.uid]);
use(g,h,2);assert.deepEqual([h.epNow,far.hpNow,h.attacked],[2,23,true]);   // ATK 6+1
g.players[0].abilities=[];h.epNow=4;assert.equal(Abilities.canUse(g,h,2).ok,false);
assert.match(Abilities.canUse(g,h,1).reason,/Passive/);
console.log('Hitmonlee: kick-and-reposition and long strike passed.');
