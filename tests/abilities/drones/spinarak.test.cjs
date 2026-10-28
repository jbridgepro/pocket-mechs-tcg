const {assert,Abilities,Status,Fx,wear,make,foe,game}=require('./h.cjs');
// Entangling Restraints: once per game the host's attack Entangles the target: no moving; removed when the host moves
let h=wear(make('breloom'),'spinarak'),t=foe({phase:h.phase,apNow:0,hp:30,hpNow:30}),g=game(h,t);Fx.dealDamage(g,h,t,{amount:2,std:true});
assert.deepEqual([Status.has(t,'entangled'),Status.get(t,'entangled').by===h.uid,Status.blocker(t,'move')],[true,true,'entangled']);
Status.remove(t,'entangled');Fx.dealDamage(g,h,t,{amount:2,std:true});assert.equal(Status.has(t,'entangled'),false);   // once per game
h=wear(make('breloom',{phase:2}),'spinarak');t=foe({phase:2,apNow:0,hp:30,hpNow:30});g=game(h,t);Fx.dealDamage(g,h,t,{amount:2,ability:true});assert.ok(Status.has(t,'entangled'));
h.phase=1;Fx.enterPhase(g,h);assert.equal(Status.has(t,'entangled'),false);   // the host moved
t=foe({phase:2,armor:'hydro'});h=wear(make('breloom'),'spinarak');g=game(h,t);Fx.dealDamage(g,h,t,{amount:2,std:true});assert.ok(Status.has(t,'entangled'));   // Hydro armor only stops Aqua/Toxic sources
// Phasing Arachno-Camo: when the host is attacked, the opponent mills a card: the attack misses and the host cannot be targeted again this round
h=wear(make('breloom',{apNow:0}),'spinarak');const a=foe({phase:h.phase,owner:1});g=game(h,a);g.players[1].deck=[{name:'Absol'},{name:'Lugia'}];g.players[1].discard=[];
let r=Fx.dealDamage(g,a,h,{amount:6,std:true});assert.deepEqual([r.amount,h.hpNow,g.players[1].deck.length,g.players[1].discard[0].name,h.tags],[0,h.hp,1,'Absol',['untargetable']]);
assert.equal(Abilities.canTarget(g,a,h),false);
g.units.push(a);r=Fx.dealDamage(g,a,h,{amount:6,std:true});assert.equal(r.amount,6);   // once per round
h=wear(make('breloom',{apNow:0}),'spinarak');g=game(h,a);g.players[1].deck=[];r=Fx.dealDamage(g,a,h,{amount:6,std:true});assert.equal(r.amount,6);   // empty deck: nothing to discard
console.log('Spinarak: entanglement and arachno-camo passed.');
