const {assert,Abilities,Status,make,foe,game,use}=require('./helpers.cjs');
// Avalanche Leap: move 1 (default toward Phase 1), +2 ATK only when it lands on Phase 1; once per round
let p=make('chien-pao',{phase:1}),g=game(p);use(g,p,1);assert.deepEqual([p.phase,p.roundBuff,p.epNow],[0,2,2]);
p=make('chien-pao',{phase:2});g=game(p);use(g,p,1);assert.deepEqual([p.phase,p.roundBuff],[1,0]);
p=make('chien-pao',{phase:2});g=game(p);use(g,p,1,[],{phase:3});assert.deepEqual([p.phase,p.roundBuff],[3,0]);   // can also retreat
p=make('chien-pao',{phase:1});g=game(p);use(g,p,1);g.players[0].abilities=[];assert.equal(Abilities.canUse(g,p,1).reason,'Already used this round.');
p=make('chien-pao',{phase:1});g=game(p,make('breloom',{phase:0}),make('zangoose',{phase:2}));assert.equal(Abilities.canUse(g,p,1).reason,'No open phase to move to.');
// Snowstorm Ambush: 5 damage; Frozen if target AP (before the hit) is lower than our ATK 6
p=make('chien-pao');let t=foe({phase:0,apNow:4});g=game(p,t);use(g,p,2);assert.deepEqual([p.epNow,t.hpNow,t.apNow],[0,9,0]);assert.ok(Status.has(t,'frozen'));
t=foe({phase:0,apNow:6});g=game(p=make('chien-pao'),t);use(g,p,2);assert.ok(!Status.has(t,'frozen'));   // 6 is not lower than 6, even though AP fell afterwards
t=foe({phase:0,apNow:2,armor:'cryo'});g=game(p=make('chien-pao'),t);use(g,p,2);assert.ok(!Status.has(t,'frozen'));   // Cryo armor is immune
t=foe({phase:0,apNow:0,hpNow:3});g=game(p=make('chien-pao'),t);use(g,p,2);assert.equal(g.units.length,1);   // kill
// a frozen Mech cannot use abilities
t=foe({phase:0,apNow:1});g=game(p=make('chien-pao'),t);use(g,p,2);t.id='asset-breloom';t.epNow=5;assert.match(Abilities.canUse(g,t,1).reason,/frozen/);
console.log('Chien Pao: leap, ambush, freeze condition and immunity passed.');
