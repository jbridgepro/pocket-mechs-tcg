const {assert,Abilities,Fx,Triggers,wear,attach,make,foe,game}=require('./h.cjs');
// Tight-Grip Salvage: attaching it re-equips armor from your equipment discard for free (one armor per Mech)
let h=make('breloom'),g=game(h);g.players[0].equipDiscard=['thermal','cryo'];attach(g,h,'aipom');
assert.deepEqual([h.armor,h.apNow,g.players[0].equipDiscard],['cryo',h.ap+3,['thermal']]);   // last discarded first; Breloom is Combat: +3
h=make('leafeon');g=game(h);g.players[0].equipDiscard=['thermal'];attach(g,h,'aipom');assert.equal(h.armor,'thermal');
h=make('pikachu');g=game(h);g.players[0].equipDiscard=['thermal'];attach(g,h,'aipom');assert.equal(h.apNow,h.ap+6);   // class match: double
h=make('breloom',{armor:'hydro'});g=game(h);g.players[0].equipDiscard=['thermal'];attach(g,h,'aipom');assert.equal(h.armor,'hydro');   // already armored
h=make('breloom');g=game(h);attach(g,h,'aipom');assert.equal(h.armor,0);   // nothing to salvage
// Armor goes to the equipment discard when its host is destroyed
const victim=make('breloom',{armor:'cryo',hpNow:1,apNow:0}),killer=foe({phase:victim.phase,owner:1});g=game(victim,killer);Fx.dealDamage(g,killer,victim,{amount:3});assert.deepEqual(g.players[0].equipDiscard,['cryo']);
// Tail-Hand Repair has nothing to repeat yet: shown as a partial passive
const a=Abilities.list(wear(make('breloom'),'aipom'));assert.deepEqual([a.length,a[3].partial,a[2].drone],[4,true,true]);
console.log('Aipom: salvage and equipment discard passed.');
