const {assert,Abilities,Fx,wear,make,foe,game,use}=require('./h.cjs');
// Ripening Aura: +1 ATK and +1 EP each turn; Dragon Fruit Boost: the next ability costs 1 EP less
let h=wear(make('lugia',{phase:0,epNow:3}),'flapple'),t=foe({phase:0,apNow:0,hp:30,hpNow:30}),g=game(h,t);Fx.startTurn(g,0);assert.deepEqual([h.roundBuff,h.epNow,h.costMod],[1,4,-1]);
Fx.startTurn(g,1);assert.equal(h.roundBuff,1);   // only your own turn
assert.equal(Abilities.costOf(h,Abilities.get(h,1)),2);use(g,h,1);assert.deepEqual([h.epNow,h.costMod],[2,0]);   // Aero Blast 3 EP -> 2
g.players[0].abilities=[];assert.equal(Abilities.costOf(h,Abilities.get(h,1)),3);   // discount used up
h=wear(make('breloom',{epNow:10}),'flapple');g=game(h);Fx.startTurn(g,0);assert.equal(h.epNow,10);
console.log('Flapple: ATK/EP aura and ability discount passed.');
