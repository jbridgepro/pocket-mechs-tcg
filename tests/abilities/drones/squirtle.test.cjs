const {assert,Fx,wear,make,foe,game}=require('./h.cjs');
// Hydro-Aura: an allied Aqua Mech within 1 phase of the host gets +2 AP (temporary) before a hit, +1 EP if it was at full HP; once per round
let h=wear(make('breloom',{phase:2}),'squirtle'),aqua=make('blastoise',{phase:3,apNow:0,epNow:4}),a=foe({phase:3,owner:1}),g=game(h,aqua,a);
let r=Fx.dealDamage(g,a,aqua,{amount:3,std:true});assert.deepEqual([r.ap,r.hp,aqua.tempAP,aqua.epNow],[2,1,2,5]);   // 2 AP soaked, 1 through; EP +1 (full HP before the hit)
r=Fx.dealDamage(g,a,aqua,{amount:3,std:true});assert.equal(aqua.tempAP,2);   // once per round
g.round=2;aqua.hpNow=2;aqua.apNow=0;aqua.epNow=4;r=Fx.dealDamage(g,a,aqua,{amount:1,std:true});assert.deepEqual([aqua.tempAP,aqua.epNow],[4,4]);   // hurt: AP only
h=wear(make('breloom',{phase:2}),'squirtle');const far=make('blastoise',{phase:4,apNow:0});g=game(h,far,a);Fx.dealDamage(g,a,far,{amount:3,std:true});assert.ok(!far.tempAP);   // two phases away
const notAqua=make('lugia',{phase:3,apNow:0});g=game(h,notAqua,a);Fx.dealDamage(g,a,notAqua,{amount:3,std:true});assert.ok(!notAqua.tempAP);
g=game(h,a);const own=wear(make('blastoise',{phase:3,apNow:0,hp:30,hpNow:30}),'squirtle');g=game(h,own,a);Fx.dealDamage(g,own,a,{amount:3,std:true});assert.ok(!own.tempAP);   // only when targeted by an enemy
// Hydrant Stream: when an enemy Mech moves into the host's phase its ATK drops by 1 for the round; once per round
h=wear(make('breloom',{phase:2}),'squirtle');let e=foe({phase:3,atk:6});g=game(h,e);e.phase=2;Fx.enterPhase(g,e);assert.equal(e.roundBuff,-1);
e.phase=3;Fx.enterPhase(g,e);e.phase=2;Fx.enterPhase(g,e);assert.equal(e.roundBuff,-1);   // once
const friend=make('zangoose',{phase:3});g=game(h,friend);friend.phase=2;Fx.enterPhase(g,friend);assert.equal(friend.roundBuff,0);   // only enemies
e=foe({phase:3,atk:6});g=game(h,e);e.phase=4;Fx.enterPhase(g,e);assert.equal(e.roundBuff,0);   // not the host's phase
console.log('Squirtle: hydro-aura and hydrant stream passed.');
