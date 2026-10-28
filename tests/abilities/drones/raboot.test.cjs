const {assert,Abilities,Fx,wear,make,foe,game}=require('./h.cjs');
// Team Spirit: when the host takes damage it gains 2 temporary AP, once per round
let h=wear(make('breloom',{apNow:0,hp:30,hpNow:30}),'raboot'),a=foe({phase:h.phase,owner:1}),g=game(h,a);Fx.dealDamage(g,a,h,{amount:2,std:true});assert.deepEqual([h.apNow,h.tempAP],[2,2]);
Fx.dealDamage(g,a,h,{amount:1,std:true});assert.equal(h.tempAP,2);g.round=2;Fx.dealDamage(g,a,h,{amount:9,std:true});assert.equal(h.tempAP,4);
// Quick Steps (slot 4): +1 ATK and accelerate 1 phase, once per round
h=wear(make('breloom',{phase:3}),'raboot');g=game(h);Abilities.resolve(g,h,3,[]);assert.deepEqual([h.phase,h.roundBuff,h.epNow],[2,1,h.ep]);   // slot 3 is Quick Steps: Breloom has 2 abilities
g.players[0].abilities=[];assert.equal(Abilities.canUse(g,h,3).reason,'Already used this round.');
h=wear(make('breloom',{phase:0}),'raboot');g=game(h);Abilities.resolve(g,h,3,[]);assert.deepEqual([h.phase,h.roundBuff],[0,1]);   // no lane to move into: still +1 ATK
console.log('Raboot: team spirit and quick steps passed.');
