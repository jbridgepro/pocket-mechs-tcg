const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Conductive Fur: enemy attacks cost the attacker 1 AP; forced deceleration is ignored
let j=make('jolteon'),a=foe({phase:0,apNow:5}),g=game(j,a);Fx.dealDamage(g,a,j,{amount:3,std:true});assert.equal(a.apNow,4);
Fx.dealDamage(g,a,j,{amount:3,ability:true});assert.equal(a.apNow,3);
Fx.dealDamage(g,a,j,{amount:2,direct:true,noTrigger:true});assert.equal(a.apNow,3);   // poison and zones are not attacks
const ally=make('breloom',{owner:0,phase:2});g=game(j,ally,a);Fx.dealDamage(g,a,ally,{amount:3,std:true});assert.equal(a.apNow,3);
assert.deepEqual(Fx.shiftOptions(g,j,{max:2,dir:'decel'},null,true),[]);assert.ok(Fx.shiftOptions(g,j,{max:2,dir:'decel'},null,false).length>0);   // forced only
assert.ok(Fx.shiftOptions(g,ally,{max:2,dir:'decel'},null,true).length>0);
// Volt-Charge Dash: accelerate 1, reach 2 phases this round
j=make('jolteon',{phase:2});let t=foe({phase:4,apNow:0}),n=foe({phase:0});g=game(j,t,n);assert.equal(Abilities.reach(g,j,t,1,true),false);
use(g,j,2);assert.deepEqual([j.phase,j.epNow,j.tags],[1,6,['range2']]);assert.deepEqual([Abilities.reach(g,j,t,1,true),Abilities.reach(g,j,n,1,true)],[false,true]);   // 1 -> 4 is 3 away
j=make('jolteon',{phase:3});g=game(j,foe({phase:4}));use(g,j,2);assert.equal(Abilities.reach(g,j,g.units[1],1,true),true);
j=make('jolteon',{phase:0});g=game(j);use(g,j,2);assert.deepEqual([j.phase,j.tags],[0,['range2']]);   // already at Phase 1: still extends range
assert.match(Abilities.canUse(g,j,1).reason,/Passive/);
console.log('Jolteon: recoil, deceleration immunity and range dash passed.');
