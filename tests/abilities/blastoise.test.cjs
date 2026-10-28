const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Barrage: 4 to the primary, 2 to enemies in the flanking phases, primary is Drenched (EP halved, pushed back 1 phase); overdrive repeats the primary hit for +2 EP
let b=make('blastoise',{epNow:10}),t=foe({phase:2,apNow:0,hp:30,hpNow:30,epNow:5}),f1=foe({phase:1,apNow:0,hp:30,hpNow:30}),f2=foe({phase:3,apNow:0,hp:30,hpNow:30}),far=foe({phase:4,hp:30,hpNow:30});let g=game(b,t,f1,f2,far);
assert.equal(b.phase,3);use(g,b,1,[t.uid]);   // target 2 is adjacent to Blastoise (phase 3)
assert.deepEqual([b.epNow,t.hpNow,f1.hpNow,f2.hpNow,far.hpNow],[3,26,28,28,30]);   // ATK stays out of it: fixed 4 / 2
assert.deepEqual([Status.has(t,'drenched'),t.epNow,t.phase],[true,2,2]);   // lane 3 is held by its own team: no push
b=make('blastoise',{epNow:10});t=foe({phase:2,apNow:0,hp:30,hpNow:30});g=game(b,t);use(g,b,1,[t.uid],{overdrive:true});assert.deepEqual([t.hpNow,b.epNow],[22,1]);   // 4+4, 7+2 EP
b=make('blastoise',{epNow:8});t=foe({phase:2,apNow:0,hp:30,hpNow:30});g=game(b,t);use(g,b,1,[t.uid],{overdrive:true});assert.deepEqual([t.hpNow,b.epNow],[26,1]);   // 8 EP: cannot afford +2
b=make('blastoise',{epNow:10});t=foe({phase:2,apNow:0,epNow:5,armor:'hydro'});g=game(b,t);use(g,b,1,[t.uid]);assert.deepEqual([Status.has(t,'drenched'),t.epNow],[false,5]);   // Hydro armor: no Drench
// questions for the dialog
b=make('blastoise',{epNow:10});g=game(b,foe({phase:2}));assert.deepEqual(Abilities.questions(g,b,1).map(q=>q.key),['overdrive']);
// Aqua-Shell: +4 AP, draw a card, +1 damage while it has AP; losing all AP ends it with 2 unblockable damage to a foe
b=make('blastoise',{apNow:3});g=game(b);g.players[0].deck=[{id:'x'},{id:'y'}];use(g,b,2);assert.deepEqual([b.apNow,b.epNow,g.players[0].hand.map(c=>c.id),g.players[0].deck.length,!!b.shell],[7,2,['x'],1,true]);
assert.equal(Abilities.atkBonus(g,b),1);b.apNow=0;assert.equal(Abilities.atkBonus(g,b),0);
b=make('blastoise',{apNow:2,shell:true});const a=foe({phase:b.phase,apNow:0,hp:20,hpNow:20});g=game(b,a);Fx.dealDamage(g,a,b,{amount:2,std:true});assert.deepEqual([!!b.shell,a.hpNow],[false,18]);
Fx.dealDamage(g,a,b,{amount:2,std:true});assert.equal(a.hpNow,18);   // effect is gone
b=make('blastoise',{apNow:1,printedPhase:5,phase:3,shell:true});g=game(b);assert.equal(Abilities.atkBonus(g,b),0);b.phase=4;assert.equal(Abilities.atkBonus(g,b),1);
b=make('blastoise',{apNow:9,hand:0});g=game(b);g.players[0].hand=Array(10).fill({id:'h'});g.players[0].deck=[{id:'x'}];use(g,b,2);assert.equal(g.players[0].deck.length,1);   // hand full: no draw
console.log('Blastoise: barrage, drench, overdrive, aqua-shell and shell break passed.');
