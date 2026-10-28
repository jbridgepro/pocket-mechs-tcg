const {assert,Abilities,Status,make,foe,game,use}=require('./helpers.cjs');
let p=make('talonflame',{phase:1}),g=game(p);use(g,p,1);assert.deepEqual([p.phase,p.roundBuff,p.epNow],[0,2,4]);   // R-014: Sky Strike costs 1
p=make('talonflame',{phase:3});g=game(p);use(g,p,1);assert.deepEqual([p.phase,p.roundBuff],[2,0]);
p=make('talonflame',{phase:1});g=game(p);use(g,p,1);g.players[0].abilities=[];assert.equal(Abilities.canUse(g,p,1).reason,'Already used this round.');
// Blazing Dive: 4 damage; Burned when target AP < our ATK (6); Thermal armor is immune
p=make('talonflame',{phase:2});let t=foe({phase:2,apNow:3});g=game(p,t);use(g,p,2);assert.deepEqual([p.epNow,t.hpNow,t.apNow],[2,9,0]);assert.ok(Status.has(t,'burned'));
p=make('talonflame',{phase:2});t=foe({phase:2,apNow:6});g=game(p,t);use(g,p,2);assert.ok(!Status.has(t,'burned'));
p=make('talonflame',{phase:2});t=foe({phase:2,apNow:0,armor:'thermal'});g=game(p,t);use(g,p,2);assert.ok(!Status.has(t,'burned'));
// Burned blocks attacks but not abilities (printed: "cannot attack next round")
t=foe({id:'asset-breloom',phase:2,apNow:0});Status.add(t,'burned');g=game(make('talonflame',{phase:2}),t);assert.equal(Abilities.canUse(g,t,1).ok,true);
console.log('Talonflame: sky strike, dive, burn condition and immunity passed.');
