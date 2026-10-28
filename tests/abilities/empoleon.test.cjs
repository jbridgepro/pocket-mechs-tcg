const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Aqua Accel Slice: accelerate 1, then 3 damage to an enemy in the new phase
let e=make('empoleon'),t=foe({phase:1,apNow:0,hp:20,hpNow:20}),other=foe({phase:3}),g=game(e,t,other);assert.equal(e.phase,2);
assert.deepEqual(Abilities.targets(g,e,1),[t.uid]);use(g,e,1);assert.deepEqual([e.epNow,e.phase,t.hpNow],[2,1,17]);
e=make('empoleon');g=game(e,foe({phase:2}));assert.equal(Abilities.canUse(g,e,1).reason,'No legal target in range.');   // nobody in the lane ahead
e=make('empoleon');g=game(e,foe({phase:1}),make('breloom',{owner:0,phase:1}));assert.equal(Abilities.canUse(g,e,1).reason,'No open phase to move to.');
// Steel Surge Emblem: +2 AP and 3 damage to an enemy in an adjacent or lower phase
e=make('empoleon',{apNow:4});const front=foe({phase:0,apNow:0,hp:20,hpNow:20}),behind=foe({phase:3,apNow:0,hp:20,hpNow:20}),back=foe({phase:4});g=game(e,front,behind,back);
assert.deepEqual(Abilities.targets(g,e,2).sort(),[front.uid,behind.uid].sort());use(g,e,2,[front.uid]);assert.deepEqual([e.epNow,e.apNow,front.hpNow],[1,6,17]);
e=make('empoleon',{apNow:8});g=game(e,front);use(g,e,2);assert.equal(e.apNow,8);   // already at max AP
console.log('Empoleon: accelerate-and-strike and steel surge passed.');
