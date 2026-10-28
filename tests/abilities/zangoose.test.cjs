const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Feral Claw Rage: reach any phase this round; +1 ATK, or +3 at 3 HP or less
let z=make('zangoose',{phase:0}),far=foe({phase:4}),g=game(z,far);assert.equal(Abilities.reach(g,z,far),false);
use(g,z,1);assert.deepEqual([z.epNow,z.roundBuff],[2,1]);assert.equal(Abilities.reach(g,z,far),true);assert.deepEqual(Abilities.targets(g,z,2),[far.uid]);
z=make('zangoose',{hpNow:3});g=game(z);use(g,z,1);assert.equal(z.roundBuff,3);
z=make('zangoose',{hpNow:4});g=game(z);use(g,z,1);assert.equal(z.roundBuff,1);
// Rivalry Surge: ATK + total SP of friendly Beasts (itself included), then -2 SP; once per round
z=make('zangoose',{epNow:10});const ally=make('lycanroc',{owner:0}),other=make('breloom',{owner:0}),t=foe({phase:z.phase,hpNow:10,apNow:0,hp:30});g=game(z,ally,other,t);
assert.deepEqual([z.sp,ally.class,ally.sp],[5,'Beast',3]);use(g,z,2);assert.deepEqual([t.hpNow,g.units.includes(t),z.sp,z.epNow],[-3,false,3,6]);   // 5 ATK + 5 + 3 = 13 vs 10 HP
g.players[0].abilities=[];assert.equal(Abilities.canUse(g,z,2).reason,'Already used this round.');
z=make('zangoose',{sp:1});g=game(z,foe({phase:z.phase}));use(g,z,2);assert.equal(z.sp,0);   // SP never goes below 0
console.log('Zangoose: any-range rage, rivalry damage, SP cost and once per round passed.');
