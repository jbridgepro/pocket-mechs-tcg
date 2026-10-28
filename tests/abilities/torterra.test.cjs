const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Forest Guard: +4 AP (max 10); +2 HP only with 2+ Scrap
let t=make('torterra',{apNow:3,hpNow:5}),g=game(t);g.players[0].scrap=2;use(g,t,1);assert.deepEqual([t.epNow,t.apNow,t.hpNow],[1,7,7]);
t=make('torterra',{apNow:3,hpNow:5});g=game(t);g.players[0].scrap=1;use(g,t,1);assert.deepEqual([t.apNow,t.hpNow],[7,5]);
t=make('torterra',{apNow:8,hpNow:8});g=game(t);g.players[0].scrap=9;use(g,t,1);assert.deepEqual([t.apNow,t.hpNow],[10,9]);   // capped; HP up to max
// Herd Migration: up to 2 other friendly Plant Mechs move 1 phase; +1 Scrap per Mech moved
t=make('torterra');const p1=make('leafeon',{owner:0,phase:1}),p2=make('leafeon',{owner:0,phase:2}),p3=make('leafeon',{owner:0,phase:3}),notPlant=make('breloom',{owner:0,phase:0});g=game(t,p1,p2,p3,notPlant);
assert.deepEqual(Abilities.targets(g,t,2).sort(),[p1.uid,p2.uid,p3.uid].sort());
t=make('torterra');const q1=make('leafeon',{owner:0,phase:2}),q2=make('leafeon',{owner:0,phase:3});g=game(t,q1,q2);use(g,t,2,[q1.uid,q2.uid]);assert.equal(t.epNow,0);
assert.deepEqual([q1.phase,q2.phase,g.players[0].scrap],[1,2,2]);   // each steps toward Phase 1 into the lane its neighbour just left
t=make('torterra');const r1=make('leafeon',{owner:0,phase:2,hpNow:1}),r2=make('leafeon',{owner:0,phase:3});g=game(t,r1,r2);use(g,t,2,[r2.uid]);assert.deepEqual([r1.phase,r2.phase],[1,3]);   // the second Plant is filled in automatically (the chosen one is boxed in and stays)
t=make('torterra');const boxed=make('leafeon',{owner:0,phase:2});g=game(t,boxed,make('breloom',{owner:0,phase:1}),make('breloom',{owner:0,phase:3}));use(g,t,2);assert.deepEqual([boxed.phase,g.players[0].scrap],[2,0]);   // nowhere to go: no Scrap
t=make('torterra');const e=foe({phase:2,class:'Plant'});g=game(t,e);assert.equal(Abilities.canUse(g,t,2).reason,'No legal target in range.');   // enemies are not allies
t=make('torterra');g=game(t);assert.equal(Abilities.canUse(g,t,2).reason,'No legal target in range.');   // itself is excluded
console.log('Torterra: forest guard and herd migration passed.');
