const {assert,Abilities,Fx,wear,make,foe,game}=require('./h.cjs');
// Areal Terrain Adjust: Earth hosts gain 1 AP when they attack, once per round (max 10)
let h=wear(make('sandslash',{apNow:5}),'diglett'),t=foe({phase:h.phase,apNow:0,hp:30,hpNow:30}),g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.apNow,6);
Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.apNow,6);g.round=2;Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.apNow,7);
h=wear(make('sandslash',{apNow:10}),'diglett');g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.apNow,10);
h=wear(make('breloom',{apNow:5}),'diglett');g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(h.apNow,5);   // not Earth
h=wear(make('sandslash',{apNow:5}),'diglett');g=game(h,t);Fx.dealDamage(g,h,t,{amount:3,ability:true});assert.equal(h.apNow,6);   // abilities count as attacks
// Seismic Burrow (slot 4): once per game, one phase toward Phase 1; standard attacks cannot target it until the round ends
h=wear(make('sandslash',{phase:2}),'diglett');const e=foe({phase:2});g=game(h,e);Abilities.resolve(g,h,4,[]);assert.deepEqual([h.phase,h.tags],[1,['underground']]);
assert.deepEqual([Abilities.canTarget(g,e,h,true),Abilities.canTarget(g,e,h,false)],[false,true]);   // abilities can still reach it
g.players[0].abilities=[];assert.equal(Abilities.canUse(g,h,4).reason,'Already used this game.');
h=wear(make('sandslash',{phase:2,tags:[]}),'diglett');g=game(h,e);h.tags=[];assert.equal(Abilities.canTarget(g,e,h,true),true);
assert.equal(Abilities.list(h)[3].name,'Seismic Burrow');
console.log('Diglett: terrain adjust and seismic burrow passed.');
