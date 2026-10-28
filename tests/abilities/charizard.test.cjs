const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Draconic Inferno: 2 damage to each enemy in range, +1 per extra EP spent (max 3, capped by EP left)
let z=make('charizard'),a=foe({phase:z.phase,apNow:0}),c=foe({phase:z.phase-1,apNow:0}),far=foe({phase:4,apNow:0}),g=game(z,a,c,far);
use(g,z,1);assert.deepEqual([z.epNow,a.hpNow,c.hpNow,far.hpNow],[4,8,8,10]);
z=make('charizard');a=foe({phase:z.phase,apNow:0});g=game(z,a);use(g,z,1,[],{extra:2});assert.deepEqual([z.epNow,a.hpNow],[2,6]);
z=make('charizard',{epNow:4});a=foe({phase:z.phase,apNow:0});g=game(z,a);use(g,z,1,[],{extra:3});assert.deepEqual([z.epNow,a.hpNow],[0,7]);   // only 1 EP spare
z=make('charizard');a=foe({phase:z.phase,apNow:0});g=game(z,a);use(g,z,1,[],{extra:9});assert.equal(z.epNow,1);   // capped at 3 extra
// Sky Reign Blitz: accelerate up to 2; +2 ATK and +2 HP only if an enemy shares the new phase; once per round
z=make('charizard',{phase:3,hpNow:5});a=foe({phase:1});g=game(z,a);use(g,z,2);assert.deepEqual([z.epNow,z.phase,z.roundBuff,z.hpNow],[1,1,2,7]);
z=make('charizard',{phase:3,hpNow:5});a=foe({phase:4});g=game(z,a);use(g,z,2);assert.deepEqual([z.phase,z.roundBuff,z.hpNow],[1,0,5]);
z=make('charizard',{phase:3,epNow:10});g=game(z,foe({phase:1}));use(g,z,2);g.players[0].abilities=[];assert.equal(Abilities.canUse(g,z,2).reason,'Already used this round.');
g.round=2;z.epNow=6;assert.equal(Abilities.canUse(g,z,2).ok,true);
console.log('Charizard: area damage, extra EP, move-and-buff, once per round passed.');
