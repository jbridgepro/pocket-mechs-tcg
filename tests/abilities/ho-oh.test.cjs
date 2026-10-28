const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Regenerative Plumage: +1 HP at the start of each of your turns; other allied Aerial Mechs shrug off statuses
let h=make('ho-oh',{hpNow:5}),g=game(h);Fx.startTurn(g,0);assert.equal(h.hpNow,6);Fx.startTurn(g,1);assert.equal(h.hpNow,6);h.hpNow=9;Fx.startTurn(g,0);assert.equal(h.hpNow,9);
const bird=make('talonflame',{owner:0}),ground=make('breloom',{owner:0}),enemyBird=make('lugia',{owner:1});g=game(h,bird,ground,enemyBird);
assert.deepEqual([Status.add(bird,'frozen',{g}),Status.add(ground,'frozen',{g}),Status.add(enemyBird,'frozen',{g}),Status.add(h,'frozen',{g})],[false,true,true,true]);
g=game(bird);assert.equal(Status.add(bird,'burned',{g}),true);   // Ho-Oh gone: no protection
// Rainbow Wing Overdrive: every ally +1 ATK and +1 phase forward; allies and Ho-Oh survive one lethal blow at 1 HP
h=make('ho-oh',{phase:3});const a1=make('breloom',{owner:0,phase:1}),a2=make('zangoose',{owner:0,phase:2}),e=foe({phase:2,apNow:0,hp:30,hpNow:30});g=game(h,a2,a1,e);use(g,h,2);
assert.deepEqual([h.epNow,[a1.phase,a2.phase,h.phase],[a1.roundBuff,a2.roundBuff,h.roundBuff]],[3,[0,1,2],[1,1,1]]);   // front-most moves first so nobody blocks anybody
assert.ok([a1,a2,h].every(u=>u.tags.includes('rainbow')));
a2.hpNow=2;a2.apNow=0;let r=Fx.dealDamage(g,e,a2,{amount:9,std:true});assert.deepEqual([r.destroyed,a2.hpNow,g.units.includes(a2),a2.resurrected],[false,1,true,true]);
r=Fx.dealDamage(g,e,a2,{amount:9,std:true});assert.deepEqual([r.destroyed,g.units.includes(a2)],[true,false]);   // once per Mech
const idle=make('breloom',{owner:0,phase:4,hpNow:1,apNow:0});g=game(idle,e);r=Fx.dealDamage(g,e,idle,{amount:9,std:true});assert.equal(r.destroyed,true);   // no overdrive: no protection
h=make('ho-oh',{phase:0});g=game(h);use(g,h,2);assert.deepEqual([h.phase,h.roundBuff],[0,1]);
assert.match(Abilities.canUse(g,h,1).reason,/Passive/);
console.log('Ho-Oh: regeneration, aerial immunity aura and rainbow resurrection passed.');
