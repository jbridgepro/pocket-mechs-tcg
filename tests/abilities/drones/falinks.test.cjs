const {assert,Abilities,Fx,wear,make,foe,game}=require('./h.cjs');
// Phalanx Formation: +1 AP (temporary) at the start of your turn; United Assault: +1 damage at full HP
let h=wear(make('breloom',{apNow:3}),'falinks'),g=game(h);Fx.startTurn(g,0);assert.deepEqual([h.apNow,h.tempAP],[4,1]);Fx.startTurn(g,1);assert.equal(h.apNow,4);
h=wear(make('breloom'),'falinks');g=game(h);assert.equal(Abilities.atkBonus(g,h),1);h.hpNow=h.hp-1;assert.equal(Abilities.atkBonus(g,h),0);
const bare=make('breloom');g=game(bare);assert.equal(Abilities.atkBonus(g,bare),0);
// applies to ATK-based abilities too
const lugia=wear(make('lugia',{phase:0}),'falinks'),t=foe({phase:0,apNow:0,hp:30,hpNow:30});g=game(lugia,t);Abilities.resolve(g,lugia,1,[t.uid]);assert.equal(t.hpNow,30-(8+1+2));
console.log('Falinks: phalanx AP and full-health bonus passed.');
