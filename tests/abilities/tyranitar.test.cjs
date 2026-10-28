const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Mountain Smash: only enemies in Phase 4-5; ATK + 4 unpreventable damage; below 4 HP afterwards = destroyed (+2 Scrap)
let t=make('tyranitar'),p4=foe({phase:3,apNow:0,hp:30,hpNow:30}),p5=foe({phase:4,apNow:0}),p3=foe({phase:2});let g=game(t,p4,p5,p3);
assert.deepEqual(Abilities.targets(g,t,1).sort(),[p4.uid,p5.uid].sort());
use(g,t,1,[p4.uid]);assert.deepEqual([t.epNow,p4.hpNow,g.players[0].scrap],[5,16,0]);   // 10 + 4
t=make('tyranitar');let weak=foe({phase:3,apNow:0,hp:30,hpNow:16});g=game(t,weak);use(g,t,1);assert.deepEqual([g.units.includes(weak),g.players[0].scrap,g.players[0].vp],[false,2,2]);   // 10 + 4 leaves 2 HP -> executed
t=make('tyranitar');weak=foe({phase:3,apNow:0,hp:30,hpNow:12});g=game(t,weak);use(g,t,1);assert.deepEqual([g.units.includes(weak),g.players[0].scrap],[false,0]);   // killed by the damage itself: no bonus Scrap
t=make('tyranitar');weak=foe({phase:3,apNow:5,hp:30,hpNow:30,class:'Combat'});g=game(t,weak);use(g,t,1);assert.deepEqual([weak.apNow,weak.hpNow],[0,21]);   // 10: 5 AP + 5 HP, then 4 straight to HP
t=make('tyranitar');g=game(t,foe({phase:2}));assert.equal(Abilities.canUse(g,t,1).reason,'No legal target in range.');
// Unyielding Ramrock Armor: prevent AP damage from one attack per round (attackers up to Phase 3), for 3 EP
t=make('tyranitar');const a=foe({phase:2,apNow:0});g=game(t,a);let r=Fx.dealDamage(g,a,t,{amount:6,std:true});assert.deepEqual([r.amount,t.apNow,t.hpNow,t.epNow],[0,10,8,4]);
r=Fx.dealDamage(g,a,t,{amount:6,std:true});assert.equal(t.apNow,4);   // once per round
t=make('tyranitar');const slow=foe({phase:3});g=game(t,slow);Fx.dealDamage(g,slow,t,{amount:6,std:true});assert.equal(t.apNow,4);   // Phase 4 attacker: not allowed
t=make('tyranitar',{epNow:2});g=game(t,a);Fx.dealDamage(g,a,t,{amount:6,std:true});assert.equal(t.apNow,4);
t=make('tyranitar',{apNow:2});g=game(t,a);r=Fx.dealDamage(g,a,t,{amount:6,std:true});assert.deepEqual([r.amount,t.hpNow,t.apNow],[4,t.hp-4,2]);   // only the AP part is prevented
console.log('Tyranitar: smash, execute and ramrock armor passed.');
