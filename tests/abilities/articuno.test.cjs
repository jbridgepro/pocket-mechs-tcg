const {assert,Abilities,Status,Phase,Fx,make,foe,game,use}=require('./helpers.cjs');
// Absolute Zero Flurry (R-001a: costs 1): freeze up to 2 Mechs in Articuno's phase; frozen Mechs have 0 AP
let a=make('articuno'),t1=foe({phase:2,apNow:5}),t2=foe({phase:2,apNow:5}),other=foe({phase:3}),g=game(a,t1,t2,other);
assert.deepEqual(Abilities.targets(g,a,1).sort(),[t1.uid,t2.uid].sort());
use(g,a,1,[t1.uid]);   // one chosen, the second is filled in
assert.deepEqual([a.epNow,Status.has(t1,'frozen'),Status.has(t2,'frozen'),Status.has(other,'frozen')],[3,true,true,false]);
assert.equal(Phase.effectiveAP(t1),0);assert.equal(t1.apNow,5);   // AP is hidden, not lost
Status.tick(g.units,1);assert.equal(Phase.effectiveAP(t1),5);assert.ok(!Status.has(t1,'frozen'));
a=make('articuno');t1=foe({phase:2,apNow:5});g=game(a,t1);use(g,a,1,[t1.uid],{exact:true});assert.ok(Status.has(t1,'frozen'));
a=make('articuno');t1=foe({phase:2,apNow:5,armor:'cryo'});g=game(a,t1);use(g,a,1);assert.deepEqual([Status.has(t1,'frozen'),Status.has(t1,'armorless'),Phase.effectiveAP(t1)],[false,false,5]);   // Cryo armor: immune
assert.throws(()=>use(game(a,t1,foe({phase:2}),foe({phase:2})),a,1,['x']),/legal targets/);
// Eternal Ice Blizzard (R-002: costs 4): 5 damage to up to 2, pushed back 1 phase, Slowed 3 rounds
a=make('articuno');t1=foe({phase:2,apNow:0});t2=foe({phase:2,apNow:0});g=game(a,t1,t2);use(g,a,2);
assert.deepEqual([a.epNow,t1.hpNow,t2.hpNow],[0,5,5]);assert.ok([t1,t2].every(t=>Status.has(t,'slowed')&&t.status.find(s=>s.name==='slowed').rounds===3));
assert.deepEqual([t1.phase,t2.phase].sort(),[2,3]);   // the first pushed back takes lane 3; the second finds it taken and stays
a=make('articuno');t1=foe({phase:2,apNow:0});const wall=foe({phase:3});g=game(a,t1,wall);use(g,a,2);assert.equal(t1.phase,2);   // phase behind is occupied by its own team: no push
assert.ok(Fx.shiftOptions(g,t1,{max:4,dir:'any'},null,false).every(p=>p>t1.phase));   // slowed: voluntary moves only go back
assert.ok(Fx.shiftOptions(g,t1,{max:4,dir:'any'},null,true).some(p=>p<t1.phase));   // forced moves are unaffected
console.log('Articuno: freeze, armor hide, blizzard push and slow passed.');
