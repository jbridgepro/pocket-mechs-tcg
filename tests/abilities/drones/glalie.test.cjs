const {assert,Fx,Triggers,Phase,wear,attach,make,foe,game}=require('./h.cjs');
// Ice Shield: +2 AP on deploy, +1 more if the host wears armor
let h=make('breloom',{apNow:2}),g=game(h);attach(g,h,'glalie');assert.equal(h.apNow,4);
h=make('breloom',{apNow:2,armor:'cryo'});g=game(h);attach(g,h,'glalie');assert.equal(h.apNow,5);
// Frost Bond: +1 EP at the start of your turns; absorbs 1 damage from the first hit each round
h=wear(make('breloom',{epNow:2}),'glalie');g=game(h);Fx.startTurn(g,0);assert.equal(h.epNow,3);Fx.startTurn(g,1);assert.equal(h.epNow,3);
const a=foe({phase:h.phase,owner:1});h=wear(make('breloom',{apNow:0,hp:30,hpNow:30}),'glalie');g=game(h,a);let r=Fx.dealDamage(g,a,h,{amount:4,std:true});assert.deepEqual([r.amount,h.hpNow],[3,27]);
r=Fx.dealDamage(g,a,h,{amount:4,std:true});assert.equal(r.amount,4);   // once per round
g.round=2;r=Fx.dealDamage(g,a,h,{amount:4,std:true});assert.equal(r.amount,3);
const bare=make('breloom',{apNow:0});g=game(bare,a);assert.equal(Fx.dealDamage(g,a,bare,{amount:4,std:true}).amount,4);
console.log('Glalie: ice shield, frost bond EP and damage absorption passed.');
