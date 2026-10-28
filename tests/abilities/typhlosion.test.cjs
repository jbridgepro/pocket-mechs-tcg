const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Rage Peak (R-015): when hit, the attacker takes 4 direct damage for 3 EP, once per turn
let t=make('typhlosion'),a=foe({phase:2,apNow:9,hp:20,hpNow:20}),g=game(t,a);Fx.dealDamage(g,a,t,{amount:1,std:true});assert.deepEqual([a.hpNow,a.apNow,t.epNow],[16,9,3]);
Fx.dealDamage(g,a,t,{amount:1,std:true});assert.equal(a.hpNow,16);   // once per turn
t=make('typhlosion',{epNow:2});g=game(t,a=foe({phase:2,hp:20,hpNow:20}));Fx.dealDamage(g,a,t,{amount:1,std:true});assert.equal(a.hpNow,20);   // cannot pay
// Cinderblast Explosion: ATK+4 damage, then Phase 5 and no attacking for a turn
t=make('typhlosion');const e=foe({phase:2,apNow:0,hp:20,hpNow:20});g=game(t,e);use(g,t,2);assert.deepEqual([t.epNow,e.hpNow,t.phase,Status.has(t,'dazed')],[0,7,4,true]);   // 9+4=13
assert.equal(Status.blocker(t,'attack'),'dazed');Status.tick(g.units,0);assert.equal(Status.blocker(t,'attack'),'dazed');Status.tick(g.units,0);assert.equal(Status.blocker(t,'attack'),undefined);   // this turn and the next
t=make('typhlosion');g=game(t,foe({phase:2,apNow:0}),make('breloom',{owner:0,phase:4}));use(g,t,2);assert.equal(t.phase,2);   // Phase 5 lane taken: stays put
t=make('typhlosion',{phase:4});g=game(t,foe({phase:4,apNow:0}));use(g,t,2);assert.equal(t.phase,4);
t=make('typhlosion');g=game(t,foe({phase:2,apNow:0,hp:10,hpNow:10}));use(g,t,2);assert.equal(g.units.length,1);   // 13 kills
assert.match(Abilities.canUse(g,t,1).reason,/Passive/);
console.log('Typhlosion: retaliation and cinderblast passed.');
