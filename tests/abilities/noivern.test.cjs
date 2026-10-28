const {assert,Abilities,Status,make,foe,game,use}=require('./helpers.cjs');
// Sonic Wave: 3 damage within 2 phases; dazed only if the target shares Noivern's phase
let n=make('noivern'),same=foe({phase:n.phase,apNow:0}),two=foe({phase:n.phase+2,apNow:0}),far=foe({phase:4,apNow:0}),g=game(n,same,two);
assert.deepEqual(Abilities.targets(g,n,1).sort(),[same.uid,two.uid].sort());
use(g,n,1,[same.uid]);assert.deepEqual([n.epNow,same.hpNow,Status.has(same,'dazed')],[2,7,true]);
n.epNow=5;use(g,n,1,[two.uid]);assert.deepEqual([two.hpNow,Status.has(two,'dazed')],[7,false]);
assert.equal(Abilities.canUse(game(make('noivern',{phase:0}),foe({phase:3})),make('noivern',{phase:0}),1).ok,false);
// Sky Roost: move, heal 2, +2 ATK; once per round; must have somewhere to go
n=make('noivern',{hpNow:4,phase:3});g=game(n);use(g,n,2);assert.deepEqual([n.phase,n.hpNow,n.roundBuff,n.epNow],[0,6,2,3]);
g.players[0].abilities=[];assert.equal(Abilities.canUse(g,n,2).reason,'Already used this round.');
n=make('noivern',{hpNow:7,phase:2});g=game(n);use(g,n,2,[],{phase:4});assert.deepEqual([n.phase,n.hpNow],[4,7]);   // heal capped at max HP
n=make('noivern',{phase:2});g=game(n,...[0,1,3,4].map(p=>make('breloom',{phase:p,owner:0})));assert.equal(Abilities.canUse(g,n,2).reason,'No open phase to move to.');
console.log('Noivern: sonic wave, same-phase daze, sky roost passed.');
