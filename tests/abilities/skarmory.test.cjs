const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Steel Wing: an attack on an enemy in a lower phase (nearer Phase 1): ATK+2; 1 direct damage if it breaks the armor; counts as the attack; once per round
let s=make('skarmory',{phase:2}),front=foe({phase:1,apNow:0,hp:30,hpNow:30}),same=foe({phase:2}),behind=foe({phase:3}),g=game(s,front,same,behind);
assert.deepEqual(Abilities.targets(g,s,1),[front.uid]);use(g,s,1);assert.deepEqual([s.epNow,front.hpNow,s.attacked],[4,30-(7-1+2),true]);   // ATK 7 -1 (Phase 3 deploy) +2; no armor to break
s=make('skarmory',{phase:2});front=foe({phase:1,apNow:2,hp:30,hpNow:30});g=game(s,front);use(g,s,1);assert.deepEqual([front.apNow,front.hpNow],[0,30-(8-2)-1]);   // armor 2 broken -> +1 direct
s=make('skarmory',{phase:2});front=foe({phase:1,apNow:9,hp:30,hpNow:30});g=game(s,front);use(g,s,1);assert.deepEqual([front.apNow>0,front.hpNow],[true,30]);   // armor holds: no extra
s=make('skarmory',{phase:2});front=foe({phase:1,apNow:0,hp:30,hpNow:30});g=game(s,front);use(g,s,1);g.players[0].abilities=[];s.epNow=5;assert.equal(Abilities.canUse(g,s,1).reason,'Already attacked in this phase.');
// Spikes Sweep: step to an adjacent phase, 3 damage to up to 2 enemies within reach of the new lane, each also loses 1 AP
s=make('skarmory',{phase:2});const a=foe({phase:0,apNow:6,hp:30,hpNow:30}),b=foe({phase:1,apNow:6,hp:30,hpNow:30}),c=foe({phase:3,apNow:6,hp:30,hpNow:30});g=game(s,a,b,c);
assert.deepEqual(Abilities.targets(g,s,2).sort(),[a.uid,b.uid,c.uid].sort());
use(g,s,2,[b.uid],{phase:1});assert.deepEqual([s.phase,s.epNow,s.attacked],[1,2,false]);   // moved once, not once per target
assert.deepEqual([a.apNow,a.hpNow,b.apNow,b.hpNow,c.apNow,c.hpNow],[2,30,2,30,6,30]);   // 3 damage absorbed by AP, then -1 AP; the far enemy is out of reach of the new lane
s=make('skarmory',{phase:2});const a2=foe({phase:0,apNow:6,hp:30,hpNow:30}),b2=foe({phase:1,apNow:6,hp:30,hpNow:30}),c2=foe({phase:3,apNow:0,hp:30,hpNow:30});g=game(s,a2,b2,c2);
use(g,s,2,[c2.uid],{phase:3,exact:true});assert.deepEqual([s.phase,c2.hpNow,a2.apNow,b2.apNow],[3,27,6,6]);   // only the enemy inside the new lane's reach is hit
s=make('skarmory',{phase:2});g=game(s,foe({phase:1}),make('breloom',{owner:0,phase:1}),make('zangoose',{owner:0,phase:3}));assert.equal(Abilities.canUse(g,s,2).reason,'No open phase to move to.');
s=make('skarmory',{phase:2});const killable=foe({phase:1,apNow:0,hp:30,hpNow:2});g=game(s,killable);use(g,s,2);assert.deepEqual([g.units.length,g.players[0].vp],[1,2]);
console.log('Skarmory: steel wing attack and spikes sweep passed.');
