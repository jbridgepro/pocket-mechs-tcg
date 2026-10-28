const {assert,Abilities,Status,Fx,Triggers,make,foe,game,use}=require('./helpers.cjs');
// Dig & Spike Trap: only with fewer Mechs than the opponent; burrow to Phase 5 and cannot be targeted; resurface next turn and attack an adjacent Mech for +2 ATK
let s=make('sandslash'),e1=foe({phase:1,apNow:0,hp:30,hpNow:30}),e2=foe({phase:3,apNow:9,hp:30,hpNow:30}),g=game(s,e1,e2);assert.equal(s.phase,2);
assert.equal(Abilities.canUse(g,s,1).ok,true);use(g,s,1);assert.deepEqual([s.epNow,s.phase,s.burrowFrom,Status.has(s,'burrowed')],[1,4,2,true]);
assert.equal(Abilities.canTarget(g,e1,s),false);assert.deepEqual(Abilities.targets(g,e1,1),[]);
Status.tick(g.units,0);assert.equal(Status.has(s,'burrowed'),true);   // still under at the end of its own turn
Fx.startTurn(g,0);assert.deepEqual([s.phase,s.burrowFrom,Status.has(s,'burrowed'),s.attacked],[2,null,false,true]);   // back home, 7+2 ATK against the weakest adjacent enemy
assert.equal(e1.hpNow,30-9);   // the weakest adjacent enemy: ATK 7+2
assert.equal(Abilities.canTarget(g,e1,s),true);
// not allowed when you have as many Mechs, or Phase 5 is taken
s=make('sandslash');g=game(s,foe({phase:1}));g.units.push(make('breloom',{owner:0,phase:0}));assert.equal(Abilities.canUse(g,s,1).reason,'You need fewer active Mechs than your opponent.');
s=make('sandslash');g=game(s,foe({phase:1}),foe({phase:2}),foe({phase:3}),make('breloom',{owner:0,phase:4}));assert.equal(Abilities.canUse(g,s,1).reason,'Phase 5 is not free.');
s=make('sandslash',{phase:4});g=game(s,foe({phase:1}),foe({phase:2}));assert.equal(Abilities.canUse(g,s,1).reason,'Phase 5 is not free.');
// resurfacing into a lane that was taken in the meantime: nearest free lane; no adjacent enemy: no attack
s=make('sandslash');const e=foe({phase:0,apNow:0,hp:30,hpNow:30});g=game(s,e,foe({phase:4}));use(g,s,1);g.units.push(make('breloom',{owner:0,phase:2}),foe({phase:3}));Fx.startTurn(g,0);assert.equal(s.phase,1);   // home taken -> nearest free lane (1)
assert.equal(e.hpNow,30-9);   // phase 1 is adjacent to the enemy in phase 0
s=make('sandslash');g=game(s,foe({phase:0,apNow:0,hp:30,hpNow:30}),foe({phase:4}));use(g,s,1);const far=g.units[1];Fx.startTurn(g,0);assert.deepEqual([s.phase,far.hpNow,s.attacked],[2,30,false]);   // nothing adjacent (0 and 4 are two away): it just resurfaces
// Crushing Claw & Rapid Spin: ATK+3; if the armor is destroyed, one more standard attack on another enemy in reach
s=make('sandslash',{epNow:5});const first=foe({phase:2,apNow:3,hp:30,hpNow:30}),second=foe({phase:1,apNow:0,hp:30,hpNow:30});g=game(s,first,second);use(g,s,2,[first.uid]);
assert.deepEqual([s.epNow,first.apNow,first.hpNow,second.hpNow],[0,0,30-(10-3),30-7]);   // 10 damage: 3 AP + 7 HP; follow-up 7 ATK
s=make('sandslash',{epNow:5,roundBuff:-3});const intact=foe({phase:2,apNow:9,hp:30,hpNow:30}),other=foe({phase:1,hp:30,hpNow:30});g=game(s,intact,other);use(g,s,2,[intact.uid]);assert.deepEqual([intact.apNow>0,other.hpNow],[true,30]);   // armor survives: no follow-up
s=make('sandslash',{epNow:5});const noArmor=foe({phase:2,apNow:0,hp:30,hpNow:30}),o2=foe({phase:1,hp:30,hpNow:30});g=game(s,noArmor,o2);use(g,s,2,[noArmor.uid]);assert.equal(o2.hpNow,30);   // had no armor to destroy
console.log('Sandslash: burrow, ambush resurfacing and claw chain passed.');
