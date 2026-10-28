const {assert,Abilities,Status,make,foe,game,use}=require('./helpers.cjs');
// Twin-Stinger Barrage: two ATK hits, 1 Toxin token each, +3 damage when the target holds 3+ tokens afterwards
let b=make('beedrill'),t=foe({phase:b.phase,apNow:0,hp:30,hpNow:30}),g=game(b,t);use(g,b,1);
assert.deepEqual([b.epNow,t.hpNow,Status.get(t,'toxin').stacks],[1,20,2]);   // 5+5, only 2 tokens
Status.add(t,'toxin');t.hpNow=30;g.players[0].abilities=[];b.epNow=3;use(g,b,1);assert.deepEqual([t.hpNow,Status.get(t,'toxin').stacks],[17,5]);   // 5+5+3
t=foe({phase:b.phase,apNow:0,hp:30,hpNow:30,armor:'hydro'});g=game(b=make('beedrill'),t);use(g,b,1);assert.deepEqual([t.hpNow,Status.get(t,'toxin').stacks],[20,2]);   // Hydro armor only stops Aqua and Toxic sources; Beedrill is Insect
// Toxic Rear-Barb Strike: adjacent only, double ATK, 3 tokens, then Beedrill returns to hand
b=make('beedrill',{phase:0});const same=foe({phase:0,apNow:0}),next=foe({phase:1,apNow:0,hp:30,hpNow:30});g=game(b,same,next);
assert.deepEqual(Abilities.targets(g,b,2),[next.uid]);
b.print={atk:5,hp:4,ap:4,ep:3};b.armor='thermal';b.atk=9;use(g,b,2);
assert.deepEqual([next.hpNow,Status.get(next,'toxin').stacks,g.units.includes(b)],[12,3,false]);   // ATK 9 doubled = 18 against AP 0
const card=g.players[0].hand[0];assert.deepEqual([card.id,card.freeDeploy,card.atk,card.hp,card.armor,card.uid],['asset-beedrill',true,5,4,0,undefined]);
console.log('Beedrill: barrage tokens, bonus damage, recall passed.');
