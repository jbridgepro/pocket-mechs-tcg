const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Hypnotic Majesty: skips next attack, SP drained for 2 turns; a Mech already at 0 SP loses 1 AP instead
let m=make('milotic'),t=foe({phase:m.phase,sp:3,apNow:4}),g=game(m,t);use(g,m,1);
assert.deepEqual([m.epNow,Status.has(t,'dazed'),Status.get(t,'drained').rounds,t.apNow],[1,true,2,4]);
assert.equal(Status.blocker(t,'attack'),'dazed');assert.equal(Status.blocker(t,'ability'),undefined);   // may still use abilities
const ally=make('zangoose',{owner:1,phase:3}),zz=make('zangoose',{owner:1,phase:4});Status.add(ally,'drained');g=game(zz,ally);
assert.equal(Fx.amountOf({sp:'Beast'},g,{...zz,owner:1}),zz.sp);   // drained Beast adds no SP
t=foe({phase:m.phase,sp:0,apNow:4});g=game(m=make('milotic'),t);use(g,m,1);assert.equal(t.apNow,3);
// Chrono-Cleanse: clears statuses and ATK penalties from itself and allies in range; next ability costs 1 less
m=make('milotic');const near=make('breloom',{phase:m.phase+1,roundBuff:-2}),far=make('breloom',{phase:4}),en=foe({phase:m.phase});
Status.add(m,'frozen');Status.add(near,'toxic');Status.add(far,'toxic');Status.add(en,'toxic');g=game(m,near,far,en);m.status=[{name:'toxin',rounds:2,stacks:2}];
use(g,m,2);assert.deepEqual([m.status.length,near.status.length,near.roundBuff,far.status.length,en.status.length,m.epNow],[0,0,0,1,1,2]);
assert.equal(m.costMod,-1);g.players[0].abilities=[];use(g,m,1);assert.deepEqual([m.epNow,m.costMod],[0,0]);   // 2 left, Hypnotic costs 3-1
assert.throws(()=>{m.epNow=2;g.players[0].abilities=[];Abilities.resolve(g,m,1,[en.uid])},/EP/);   // discount is used up
console.log('Milotic: hypnosis, drained SP, cleanse and cost discount passed.');
