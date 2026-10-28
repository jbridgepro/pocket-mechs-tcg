const {assert,Abilities,Status,Phase,Fx,make,foe,game,use}=require('./helpers.cjs');
// Pheromone Mist: Beguiled (-2 ATK, cannot target Salazzle) and forced to attack its own allies
let s=make('salazzle'),t=foe({phase:s.phase,atk:6,id:'dummy'}),g=game(s,t);const atk0=Phase.effectiveAttack(t);use(g,s,1);
assert.deepEqual([s.epNow,Phase.effectiveAttack(t)],[2,atk0-2]);assert.equal(Status.get(t,'beguiled').forceAlly,true);assert.equal(Status.get(t,'beguiled').by,s.uid);
assert.equal(Abilities.canTarget(g,t,s),false);const buddy=make('breloom',{owner:0});assert.equal(Abilities.canTarget(g,t,buddy),true);
Status.tick(g.units,1);assert.equal(Abilities.canTarget(g,t,s),true);   // lasts the victim's next turn only
t=foe({phase:s.phase,armor:'cryo'});g=game(s=make('salazzle'),t);use(g,s,1);assert.ok(Status.has(t,'beguiled'));   // Cryo armor does not stop it
// Corrosive Harem: Corrosion on every enemy (any range), Beguile only within 1; corrosion ignores armor and ticks at their turn start
s=make('salazzle');const near=foe({phase:s.phase,apNow:9}),far=foe({phase:4,apNow:9}),hydro=foe({phase:s.phase,armor:'hydro'});g=game(s,near,far,hydro);use(g,s,2);
assert.deepEqual([Status.has(near,'beguiled'),Status.has(far,'beguiled'),Status.has(near,'corrosion'),Status.has(far,'corrosion'),Status.has(hydro,'corrosion')],[true,false,true,true,false]);
assert.equal(Status.get(near,'beguiled').forceAlly,undefined);   // only Pheromone Mist forces ally attacks
Fx.startTurn(g,1);assert.deepEqual([near.hpNow,near.apNow,far.hpNow,hydro.hpNow],[9,9,9,10]);Status.tick(g.units,1);
Fx.startTurn(g,1);assert.equal(near.hpNow,8);Status.tick(g.units,1);Fx.startTurn(g,1);assert.equal(near.hpNow,8);   // 2 turns
near.hpNow=1;Status.add(near,'corrosion',{rounds:1});Fx.startTurn(g,1);assert.equal(g.units.includes(near),false);assert.equal(g.players[0].vp,2);   // corrosion can kill; Salazzle's side scores
console.log('Salazzle: beguile, forced allies, corrosion over time and immunity passed.');
