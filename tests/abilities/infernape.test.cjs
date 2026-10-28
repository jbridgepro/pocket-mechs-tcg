const {assert,Abilities,Phase,Fx,make,foe,game,use}=require('./helpers.cjs');
// Fist Flame Barrage: replaces the standard attack: every enemy in range takes base ATK-2, ignoring AP
let i=make('infernape'),a=foe({phase:0,apNow:9,hp:20,hpNow:20}),b=foe({phase:1,apNow:9,hp:20,hpNow:20}),far=foe({phase:3}),g=game(i,a,b,far);assert.equal(i.phase,0);
use(g,i,1);assert.deepEqual([i.epNow,a.hpNow,b.hpNow,a.apNow,i.attacked,g.players[0].attacks],[4,13,13,9,true,[0]]);   // 9-2 = 7
g.players[0].abilities=[];i.epNow=9;assert.equal(Abilities.canUse(g,i,1).reason,'Already attacked in this phase.');
i=make('infernape',{roundBuff:3});a=foe({phase:0,apNow:0,hp:20,hpNow:20});g=game(i,a);use(g,i,1);assert.equal(a.hpNow,13);   // uses the BASE ATK, not round buffs
// Blaze of Glory: at 3 HP or less +3 ATK and every ability costs 1 less; both end when HP climbs back above 3
i=make('infernape',{hpNow:3});a=foe({phase:0,apNow:0,hp:30,hpNow:30});g=game(i,a);assert.equal(Abilities.atkBonus(g,i),3);assert.equal(Abilities.costOf(i,Abilities.get(i,1)),2);
use(g,i,1);assert.deepEqual([i.epNow,a.hpNow],[5,20]);   // base ATK 9 + 3 rage - 2 = 10 damage, cost 3-1
i.hpNow=4;assert.equal(Abilities.atkBonus(g,i),0);assert.equal(Abilities.costOf(i,Abilities.get(i,1)),3);
i=make('infernape',{hpNow:3});g=game(i,a);a.hpNow=30;Fx.dealDamage(g,i,a,{amount:Phase.effectiveAttack(i)+Abilities.atkBonus(g,i),std:true});assert.equal(a.hpNow,18);   // standard attack: ATK 9 + 3 rage
i=make('infernape',{hpNow:3,epNow:2});g=game(i,foe({phase:0}));assert.equal(Abilities.canUse(g,i,1).ok,true);   // discounted cost 2 is affordable
assert.match(Abilities.canUse(g,i,2).reason,/Passive/);
console.log('Infernape: area barrage and rage passive passed.');
