const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Poisoned Strike: ATK damage + Toxic; Toxic costs 1 AP and 1 HP (never below 1) at the start of the victim's next 2 turns
let d=make('drapion'),t=foe({phase:d.phase,apNow:0,hp:10,hpNow:10}),g=game(d,t);use(g,d,1);assert.deepEqual([d.epNow,t.hpNow,Status.get(t,'toxic').rounds],[1,4,2]);
t.apNow=3;Fx.startTurn(g,1);assert.deepEqual([t.apNow,t.hpNow],[2,3]);Status.tick(g.units,1);Fx.startTurn(g,1);assert.deepEqual([t.apNow,t.hpNow],[1,2]);Status.tick(g.units,1);
Fx.startTurn(g,1);assert.deepEqual([t.apNow,t.hpNow],[1,2]);assert.ok(!Status.has(t,'toxic'));   // expired after 2 turns
t=foe({phase:d.phase,apNow:0,hp:10,hpNow:1});g=game(d=make('drapion'),t);Status.add(t,'toxic');t.apNow=1;Fx.startTurn(g,1);assert.deepEqual([t.apNow,t.hpNow],[1,1]);   // minimum 1
t=foe({phase:d.phase,apNow:0,armor:'hydro'});g=game(d=make('drapion'),t);use(g,d,1);assert.ok(!Status.has(t,'toxic'));
// Ambush from the Abyss: only enemies in a higher-numbered phase within 2; moves 1 toward, then attacks; kill = +1 Scrap
d=make('drapion');let near=foe({phase:3,apNow:0,hp:30,hpNow:30}),far=foe({phase:4,apNow:0,hp:30,hpNow:30}),behind=foe({phase:1}),out=foe({phase:5-5});g=game(d,near,far,behind);
assert.deepEqual(Abilities.targets(g,d,2).sort(),[near.uid,far.uid].sort());
use(g,d,2,[far.uid]);assert.deepEqual([d.phase,d.epNow,far.hpNow],[3,2,25]);   // moved 2->3 (-1 ATK for the later phase), attacked for 5
d=make('drapion');near=foe({phase:3,apNow:0,hp:30,hpNow:30});g=game(d,near);use(g,d,2);assert.equal(d.phase,2);assert.equal(near.hpNow,24);   // already adjacent: stays put, full ATK 6
d=make('drapion');far=foe({phase:4,apNow:0,hp:30,hpNow:30});const wall=make('breloom',{phase:3,owner:0});g=game(d,far,wall);use(g,d,2);assert.deepEqual([d.phase,far.hpNow],[2,30]);   // lane blocked: no move, still out of reach, no attack
d=make('drapion');near=foe({phase:3,apNow:0,hpNow:2});g=game(d,near);use(g,d,2);assert.deepEqual([g.players[0].scrap,g.units.length],[1,1]);
console.log('Drapion: toxic damage over time, ambush movement and scrap passed.');
