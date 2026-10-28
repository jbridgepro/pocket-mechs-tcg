const {assert,Abilities,Triggers,Fx,make,foe,game,use}=require('./helpers.cjs');
// Blazing Combat: all enemies in range; AP>=3 adds +2 and ignores 1 AP
let b=make('blaziken'),a=foe({phase:b.phase,apNow:3}),c=foe({phase:b.phase+1,apNow:0}),far=foe({phase:4}),g=game(b,a,c,far);
assert.equal(b.apNow,6);let ev=use(g,b,1);
assert.deepEqual([b.epNow,a.apNow,a.hpNow,c.hpNow,far.hpNow],[3,1,8,6,10]);   // a: 4 dmg, AP absorbs 2 (1 ignored) -> 2 HP; c: 4 HP
assert.equal(ev.filter(e=>e.type==='damage').length,2);
b=make('blaziken',{apNow:2});a=foe({phase:b.phase,apNow:0});g=game(b,a);use(g,b,1);assert.equal(a.hpNow,8);   // AP<3: plain 2
b=make('blaziken');g=game(b,foe({phase:4}));assert.equal(Abilities.canUse(g,b,1).reason,'No legal target in range.');
// Overheat Acceleration: +2 ATK, accelerate up to 2 phases, cost 5
b=make('blaziken',{phase:3});g=game(b);use(g,b,2);assert.deepEqual([b.epNow,b.roundBuff,b.phase],[1,2,1]);assert.ok(b.tags.includes('overheat'));
b=make('blaziken',{phase:3});const ally=make('charizard',{phase:1,owner:0});g=game(b,ally);use(g,b,2);assert.equal(b.phase,2);   // blocked phase skipped
b=make('blaziken',{phase:3});g=game(b);use(g,b,2,[],{phase:2});assert.equal(b.phase,2);   // chosen destination
b=make('blaziken',{epNow:4});g=game(b);assert.match(Abilities.canUse(g,b,2).reason,/EP/);
// a kill while overheated grants a 2-phase jump; without overheat it does not
b=make('blaziken');a=foe({phase:b.phase,hpNow:1,apNow:0});g=game(b,a);use(g,b,2);Fx.dealDamage(g,b,a,{amount:3});assert.equal(b.jump,2);
b=make('blaziken');a=foe({phase:b.phase,hpNow:1,apNow:0});g=game(b,a);Fx.dealDamage(g,b,a,{amount:3});assert.ok(!b.jump);
console.log('Blaziken: both abilities, AP branch, movement, kill-jump passed.');
