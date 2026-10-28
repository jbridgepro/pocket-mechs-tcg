const {assert,Abilities,Status,make,foe,game,use}=require('./helpers.cjs');
// Aero Blast: ATK+2 direct to HP; extra attack only from Phase 1
let l=make('lugia'),t=foe({phase:l.phase,hpNow:10,apNow:9}),g=game(l,t);assert.equal(l.phase,0);use(g,l,1);assert.deepEqual([l.epNow,t.hpNow,t.apNow,l.bonusAttacks],[4,0,9,1]);   // ATK 8+2=10 direct kills a 10 HP Mech
l=make('lugia',{phase:1});t=foe({phase:1,hpNow:10,apNow:0});g=game(l,t);use(g,l,1);assert.deepEqual([t.hpNow,l.bonusAttacks||0],[1,0]);   // printed Phase 1 Mech one phase back: -1 ATK -> 9 damage, no extra attack
l=make('lugia',{phase:0,atk:8,roundBuff:-3});t=foe({phase:0,hpNow:10});g=game(l,t);use(g,l,1);assert.equal(t.hpNow,3);   // uses current ATK: 8-3+2=7
// Tidal Shielding: +4 AP, overflow heals, full armor heals HP, status immunity for the round
l=make('lugia',{apNow:3,hpNow:5});g=game(l);use(g,l,2);assert.deepEqual([l.epNow,l.apNow,l.hpNow],[5,7,5]);assert.equal(Status.add(l,'frozen'),false);
l=make('lugia',{apNow:8,hpNow:5});g=game(l);use(g,l,2);assert.deepEqual([l.apNow,l.hpNow],[9,8]);   // 1 AP to max, 3 left over heals HP
l=make('lugia',{apNow:9,hpNow:3});g=game(l);use(g,l,2);assert.deepEqual([l.apNow,l.hpNow],[9,7]);   // already full -> all 4 to HP
l=make('lugia',{apNow:9,hpNow:9});g=game(l);use(g,l,2);assert.deepEqual([l.apNow,l.hpNow],[9,10]);   // HP capped at max
console.log('Lugia: direct damage, extra attack, shield, overflow and immunity passed.');
