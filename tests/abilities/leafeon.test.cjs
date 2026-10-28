const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Solar Regeneration (sunny always): at the start of your turn pay 4 EP to heal 2, up to 9 HP total
let l=make('leafeon',{hpNow:6}),g=game(l);Fx.startTurn(g,0);assert.deepEqual([l.hpNow,l.epNow],[8,4]);
Fx.startTurn(g,0);assert.deepEqual([l.hpNow,l.epNow],[9,0]);   // 8 -> 9: only 1 of 2, still costs 4
Fx.startTurn(g,0);assert.deepEqual([l.hpNow,l.epNow],[9,0]);
l=make('leafeon',{hpNow:7,epNow:3});g=game(l);Fx.startTurn(g,0);assert.deepEqual([l.hpNow,l.epNow],[7,3]);   // cannot pay
l=make('leafeon',{hpNow:7});g=game(l);Fx.startTurn(g,1);assert.equal(l.hpNow,7);   // only your own turn
l=make('leafeon',{hpNow:9});g=game(l);Fx.startTurn(g,0);assert.equal(l.epNow,8);   // nothing to heal: no EP spent
// Eco-Blade Amplifier: next standard attack: +1 unblockable damage, and +3 ATK if exactly 0 AP
l=make('leafeon');g=game(l);use(g,l,2);assert.deepEqual([l.epNow,l.tags],[6,['ecoblade']]);
let t=foe({phase:0,apNow:9,hp:30,hpNow:30});g=game(l,t);assert.equal(Abilities.atkBonus(g,l),0);   // AP > 0: no ATK bonus
Fx.dealDamage(g,l,t,{amount:3,std:true});Abilities.afterAttack(g,l,t);assert.deepEqual([t.apNow,t.hpNow,l.tags],[6,29,[]]);   // 1 direct on top
Abilities.afterAttack(g,l,t);assert.equal(t.hpNow,29);   // used up
l=make('leafeon',{apNow:0,tags:['ecoblade']});g=game(l,t);assert.equal(Abilities.atkBonus(g,l),3);
l=make('leafeon',{apNow:0});g=game(l,t);assert.equal(Abilities.atkBonus(g,l),0);   // not armed
l=make('leafeon',{apNow:1,printedPhase:3,phase:1,tags:['ecoblade']});g=game(l,t);assert.equal(Abilities.atkBonus(g,l),3);l.phase=2;assert.equal(Abilities.atkBonus(g,l),0);
assert.match(Abilities.canUse(g,l,1).reason,/Passive/);
console.log('Leafeon: solar regeneration and eco-blade passed.');
