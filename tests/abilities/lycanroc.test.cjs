const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Midnight Pounce: only from Phase 1 or 2; target up to 2 phases away; ATK damage, then +4 ATK this round
let l=make('lycanroc',{phase:1}),t=foe({phase:3,apNow:0,hp:30,hpNow:30}),far=foe({phase:4}),g=game(l,t,far);
assert.deepEqual(Abilities.targets(g,l,1),[t.uid]);use(g,l,1);assert.deepEqual([l.epNow,t.hpNow,l.roundBuff],[1,26,4]);   // ATK 4
l=make('lycanroc',{phase:2});g=game(l,foe({phase:3}));assert.equal(Abilities.canUse(g,l,1).reason,'No legal target in range.');   // Phase 3: not allowed
l=make('lycanroc',{phase:0});t=foe({phase:2,apNow:0,hp:30,hpNow:30});g=game(l,t);use(g,l,1);assert.equal(t.hpNow,26-0);
// Steadfast Hunter: hit for 2+ -> 1 less damage (never below 1), +1 AP, one extra attack, 2 EP, once per round
l=make('lycanroc',{apNow:3});const a=foe({phase:2,apNow:0});g=game(l,a);let r=Fx.dealDamage(g,a,l,{amount:4,std:true});
assert.deepEqual([r.amount,r.ap,l.apNow,l.bonusAttacks,l.epNow],[3,3,1,1,2]);   // 3 soaked by 3 AP, then +1 AP
r=Fx.dealDamage(g,a,l,{amount:4,std:true});assert.equal(r.amount,4);   // once per round
l=make('lycanroc');g=game(l,a);r=Fx.dealDamage(g,a,l,{amount:1,std:true});assert.deepEqual([r.amount,l.epNow,l.bonusAttacks],[1,4,undefined]);   // a 1-damage hit is already the minimum
l=make('lycanroc',{epNow:1});g=game(l,a);r=Fx.dealDamage(g,a,l,{amount:5,std:true});assert.equal(r.amount,5);   // cannot pay
l=make('lycanroc');g=game(l,a);g.round=1;Fx.dealDamage(g,a,l,{amount:5,std:true});g.round=2;r=Fx.dealDamage(g,a,l,{amount:5,std:true});assert.equal(r.amount,4);   // next round again
assert.match(Abilities.canUse(g,l,2).reason,/Passive/);
console.log('Lycanroc: pounce range rule, buff and steadfast reaction passed.');
