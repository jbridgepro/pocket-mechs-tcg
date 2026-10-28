const {assert,Abilities,Status,Fx,wear,make,foe,game}=require('./h.cjs');
// Echolocation Venom: when the host attacks, the target loses 1 more AP (once per round), even if the hit did no damage
let h=wear(make('breloom'),'zubat'),t=foe({phase:h.phase,apNow:5,hp:30,hpNow:30}),g=game(h,t);Fx.dealDamage(g,h,t,{amount:2,std:true});assert.equal(t.apNow,2);   // 2 absorbed + 1 extra
Fx.dealDamage(g,h,t,{amount:1,std:true});assert.equal(t.apNow,1);g.round=2;Fx.dealDamage(g,h,t,{amount:0,std:true});assert.equal(t.apNow,0);
t=foe({phase:h.phase,apNow:0,hp:30,hpNow:30});g=game(h,t);Fx.dealDamage(g,h,t,{amount:2,std:true});assert.equal(t.apNow,0);   // no AP left to strip
t=foe({phase:h.phase,apNow:4,hp:30,hpNow:2});g=game(h,t);Fx.dealDamage(g,h,t,{amount:9,std:true});assert.equal(g.units.length,1);   // a kill is fine
// Sonic Confusion (slot 4): once per game force an enemy in range to attack a Mech of your choice
h=wear(make('breloom'),'zubat');t=foe({phase:h.phase});const bait=make('zangoose',{owner:0,phase:h.phase+1}),ally=foe({phase:h.phase+1});g=game(h,t,bait,ally);
const qs=Abilities.questions(g,h,4,[t.uid]);assert.equal(qs[0].key,'forced');assert.deepEqual(qs[0].options.map(o=>o.value).sort(),[bait.uid,ally.uid,h.uid].sort());
Abilities.resolve(g,h,4,[t.uid],{forced:ally.uid});assert.deepEqual([Status.get(t,'confused').at,Status.get(t,'confused').rounds],[ally.uid,1]);
g.players[0].abilities=[];assert.equal(Abilities.canUse(g,h,4).reason,'Already used this game.');
assert.match(Abilities.list(h)[2].name,/Echolocation/);
console.log('Zubat: venom and sonic confusion passed.');
