const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Sub-Zero Precision Lance: 4 direct damage, then Frozen
let gl=make('glaceon'),t=foe({phase:gl.phase,apNow:9}),g=game(gl,t);use(g,gl,1);assert.deepEqual([gl.epNow,t.hpNow,t.apNow,Status.has(t,'frozen')],[2,6,9,true]);
// Frost-Guard Barrier (reactive): spends up to 2 EP to cut incoming damage by 1 each; immune to statuses while EP remains
gl=make('glaceon',{apNow:0});let a=foe({phase:gl.phase,owner:1});g=game(gl,a);
let r=Fx.dealDamage(g,a,gl,{amount:5});assert.deepEqual([r.amount,gl.epNow,gl.hpNow],[3,3,3]);
gl=make('glaceon',{apNow:0,epNow:1});g=game(gl,a);r=Fx.dealDamage(g,a,gl,{amount:5});assert.deepEqual([r.amount,gl.epNow],[4,0]);   // only 1 EP to spend
gl=make('glaceon',{apNow:0,epNow:0});g=game(gl,a);r=Fx.dealDamage(g,a,gl,{amount:5});assert.equal(r.amount,5);   // no EP, no reaction
gl=make('glaceon',{apNow:0});g=game(gl,a);r=Fx.dealDamage(g,a,gl,{amount:1});assert.deepEqual([r.amount,gl.epNow],[0,4]);   // never spends more than the damage
gl=make('glaceon');assert.equal(Status.add(gl,'burned'),false);gl.epNow=0;assert.equal(Status.add(gl,'burned'),true);   // immunity needs the barrier
gl=make('glaceon');g=game(gl,a);Fx.dealDamage(g,a,gl,{amount:4,direct:true,noTrigger:true});assert.equal(gl.epNow,5);   // passive damage (poison, hazards) does not trigger it
assert.equal(Abilities.canUse(g,gl,2).ok,false);assert.match(Abilities.canUse(g,gl,2).reason,/Passive/);assert.match(Abilities.describe(gl).ability2,/Reactive/);
console.log('Glaceon: lance, reactive barrier, EP limits and status immunity passed.');
