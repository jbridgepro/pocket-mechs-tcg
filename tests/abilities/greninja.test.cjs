const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Hidden Senses: reach any phase; untargetable until it has attacked this round
let gr=make('greninja',{phase:0}),far=foe({phase:4,apNow:0}),g=game(gr,far);
assert.equal(Abilities.reach(g,gr,far),true);assert.deepEqual(Abilities.targets(g,gr,2),[far.uid]);
assert.equal(Abilities.canTarget(g,far,gr),false);gr.attacked=true;assert.equal(Abilities.canTarget(g,far,gr),true);
gr.attacked=false;use(g,gr,2);assert.equal(gr.revealed,g.round);assert.equal(Abilities.canTarget(g,far,gr),true);   // an ability attack reveals it too
g.round=2;assert.equal(Abilities.canTarget(g,far,gr),false);
assert.equal(Abilities.canTarget(g,make('breloom'),make('breloom',{owner:0})),true);   // other Mechs are unaffected
assert.equal(Abilities.canUse(g,gr,1).ok,false);   // passive
// Compressed Water Shuriken: ATK+2; +2 direct only when the target has 0 AP before the hit
gr=make('greninja',{phase:0});let t=foe({phase:0,apNow:0});g=game(gr,t);use(g,gr,2);assert.deepEqual([gr.epNow,t.hpNow],[6,1]);   // 7 + 2 direct
gr=make('greninja',{phase:0});t=foe({phase:0,apNow:3});g=game(gr,t);use(g,gr,2);assert.deepEqual([t.apNow,t.hpNow],[0,6]);   // 7: 3 AP, 4 HP, no bonus
gr=make('greninja',{phase:0});t=foe({phase:0,apNow:7});g=game(gr,t);use(g,gr,2);assert.deepEqual([t.apNow,t.hpNow],[0,10]);   // AP absorbs all; AP was not 0
console.log('Greninja: stealth, any-phase reach, shuriken bonus passed.');
