const {assert,Abilities,Triggers,make,foe,game,use}=require('./helpers.cjs');
// Overcharge Thrust: +2 ATK, +1 speed (accelerate 1), 1 HP at the end of the round
let h=make('heracross',{phase:3}),g=game(h);use(g,h,1);assert.deepEqual([h.epNow,h.roundBuff,h.phase],[3,2,2]);assert.ok(h.tags.includes('overcharge'));
Triggers.fire(g,'endRound',{});assert.equal(h.hpNow,5);
const plain=make('heracross');g=game(plain);Triggers.fire(g,'endRound',{});assert.equal(plain.hpNow,6);   // no overcharge -> no backlash
h=make('heracross',{hpNow:1});g=game(h,foe());use(g,h,1);Triggers.fire(g,'endRound',{});assert.deepEqual([g.units.length,g.players[1].vp],[1,2]);   // dies to its own backlash: opponent scores
// Scarab Shield Breaker: damage = current HP, then lose 1 HP
h=make('heracross',{hpNow:5});let t=foe({phase:h.phase,apNow:0});g=game(h,t);use(g,h,2);assert.deepEqual([h.epNow,t.hpNow,h.hpNow],[2,5,4]);
h=make('heracross',{hpNow:1});t=foe({phase:h.phase,apNow:0});g=game(h,t);use(g,h,2);assert.deepEqual([t.hpNow,g.units.includes(h),g.players[1].vp],[9,false,2]);
// self-damage goes direct (ignores own AP)
h=make('heracross',{hpNow:4,apNow:5});t=foe({phase:h.phase,apNow:0});g=game(h,t);use(g,h,2);assert.deepEqual([h.hpNow,h.apNow],[3,5]);
console.log('Heracross: overcharge, backlash, self-KO scoring, shield breaker passed.');
