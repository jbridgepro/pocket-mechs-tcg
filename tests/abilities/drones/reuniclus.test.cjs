const {assert,Fx,Triggers,wear,make,foe,game}=require('./h.cjs');
// Cosmic Nexus: +1 ATK and +1 temporary AP at the start of your turn
let h=wear(make('breloom',{apNow:2}),'reuniclus'),g=game(h);Fx.startTurn(g,0);assert.deepEqual([h.roundBuff,h.apNow,h.tempAP],[1,3,1]);Fx.startTurn(g,1);assert.equal(h.roundBuff,1);
// Harmonious Barrier: once per game an attack that hits the host does 2 less
h=wear(make('breloom',{apNow:0,hp:30,hpNow:30}),'reuniclus');const a=foe({phase:h.phase,owner:1});g=game(h,a);let r=Fx.dealDamage(g,a,h,{amount:5,std:true});assert.deepEqual([r.amount,h.hpNow],[3,27]);
r=Fx.dealDamage(g,a,h,{amount:5,std:true});assert.equal(r.amount,5);g.round=9;r=Fx.dealDamage(g,a,h,{amount:5,std:true});assert.equal(r.amount,5);   // once per GAME, not per round
h=wear(make('breloom',{apNow:0}),'reuniclus');g=game(h,a);r=Fx.dealDamage(g,a,h,{amount:1,std:true});assert.equal(r.amount,0);   // never below 0
const plain=make('breloom',{apNow:0});g=game(plain,a);assert.equal(Fx.dealDamage(g,a,plain,{amount:5,std:true}).amount,5);
console.log('Reuniclus: nexus bonus and once-per-game barrier passed.');
