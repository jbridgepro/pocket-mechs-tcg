const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Slime Coating (reactive): when Goodra or an adjacent ally is damaged, pay 2 EP -> next two hits are reduced by 1 and the attacker corrodes
let go=make('goodra'),ally=make('breloom',{owner:0,phase:go.phase-1,apNow:0,hp:20,hpNow:20}),a=foe({phase:ally.phase,apNow:0,hp:30,hpNow:30}),g=game(go,ally,a);
let r=Fx.dealDamage(g,a,ally,{amount:3});assert.deepEqual([r.amount,ally.coat,go.epNow,Status.has(a,'corrosion')],[3,2,3,false]);   // the triggering hit is not reduced
r=Fx.dealDamage(g,a,ally,{amount:3});assert.deepEqual([r.amount,ally.coat,Status.get(a,'corrosion').stacks],[2,1,1]);
r=Fx.dealDamage(g,a,ally,{amount:3});assert.deepEqual([r.amount,ally.coat,Status.get(a,'corrosion').stacks],[2,0,2]);
r=Fx.dealDamage(g,a,ally,{amount:1});assert.equal(go.epNow,1);   // coating gone: reacts again (costs 2 EP: 3 -> 1)
go=make('goodra');const far=make('breloom',{owner:0,phase:go.phase-2,apNow:0});a=foe({phase:2});g=game(go,far,a);Fx.dealDamage(g,a,far,{amount:3});assert.deepEqual([far.coat,go.epNow],[undefined,5]);   // not adjacent
go=make('goodra',{epNow:1});g=game(go,a);Fx.dealDamage(g,a,go,{amount:3});assert.ok(!go.coat);   // cannot pay
go=make('goodra');g=game(go,a);Fx.dealDamage(g,a,go,{amount:2,direct:true,noTrigger:true});assert.ok(!go.coat);   // passive damage does not trigger it
a=foe({phase:2,armor:'hydro'});go=make('goodra');g=game(go,a);Fx.dealDamage(g,a,go,{amount:3});Fx.dealDamage(g,a,go,{amount:3});assert.ok(Status.has(a,'corrosion'));   // Hydro armor only stops Aqua and Toxic sources; Goodra is Draconic
// Toxic Deluge: hazard on a phase next to Goodra (default: the one holding most enemies); 2 damage ignoring armor on entering or ending a turn there
go=make('goodra');const e1=foe({phase:4,apNow:9,hp:30,hpNow:30}),e2=foe({phase:4,apNow:9,hp:30,hpNow:30});g=game(go,e1,e2);use(g,go,2);
assert.deepEqual([go.epNow,g.hazards.length,g.hazards[0].phase,g.hazards[0].rounds],[2,1,4,2]);
Fx.endTurnHazards(g,1);assert.deepEqual([e1.hpNow,e2.hpNow,e1.apNow],[28,28,9]);   // ends turn inside
const mover=foe({phase:2,hp:30,hpNow:30});g.units.push(mover);mover.phase=4;Fx.enterPhase(g,mover);assert.equal(mover.hpNow,28);   // entering
Fx.endTurnHazards(g,0);assert.equal(go.hpNow,go.hp);   // other lanes are safe
Fx.expireHazards(g);assert.equal(g.hazards.length,1);Fx.expireHazards(g);assert.equal(g.hazards.length,0);
go=make('goodra');g=game(go,foe({phase:2}));use(g,go,2,[],{phase:2});assert.equal(g.hazards[0].phase,2);   // chosen lane
g.players[0].abilities=[];go.epNow=9;assert.equal(Abilities.canUse(g,go,2).reason,'Already used this round.');
go=make('goodra',{phase:0});g=game(go);use(g,go,2);assert.equal(g.hazards[0].phase,1);   // only one adjacent lane
// a Mech killed by its own team's zone scores for the opponent
const own=make('breloom',{owner:0,phase:4,hpNow:1});go=make('goodra');g=game(go,own);use(g,go,2,[],{phase:4});Fx.endTurnHazards(g,0);assert.deepEqual([g.units.includes(own),g.players[1].vp],[false,2]);
console.log('Goodra: coating reaction, corrosion retaliation, toxic zone entry, end-of-turn and expiry passed.');
