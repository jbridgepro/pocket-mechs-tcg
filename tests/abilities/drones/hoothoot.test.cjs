const {assert,Abilities,Fx,Triggers,wear,make,foe,game}=require('./h.cjs');
// Chrono-Recalibration: +1 EP at the end of a round in which the host did not attack
let h=wear(make('breloom',{epNow:2}),'hoothoot'),g=game(h);Triggers.fire(g,'endRound',{});assert.equal(h.epNow,3);
h=wear(make('breloom',{epNow:2,attacked:true}),'hoothoot');g=game(h);Triggers.fire(g,'endRound',{});assert.equal(h.epNow,2);
// Advanced Keen Eye: on its first attack each round reveal up to 2 cards from the opponent's hand: +1 ATK for each
h=wear(make('breloom'),'hoothoot');let t=foe({phase:h.phase,apNow:0,hp:30,hpNow:30});g=game(h,t);g.players[1].hand=[{name:'Absol'},{name:'Lugia'},{name:'Zubat'}];
assert.equal(Abilities.atkBonus(g,h),2);Fx.dealDamage(g,h,t,{amount:4+Abilities.atkBonus(g,h),std:true});assert.equal(t.hpNow,24);
assert.match(g.log[0],/reveals Absol, Lugia/);assert.equal(Abilities.atkBonus(g,h),0);   // used up this round
g.round=2;assert.equal(Abilities.atkBonus(g,h),2);
g.players[1].hand=[{name:'Absol'}];assert.equal(Abilities.atkBonus(g,h),1);g.players[1].hand=[];assert.equal(Abilities.atkBonus(g,h),0);
console.log('Hoothoot: EP recalibration and keen-eye reveal passed.');
