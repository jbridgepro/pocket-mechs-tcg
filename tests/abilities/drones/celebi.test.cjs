const {assert,Abilities,Status,Fx,Triggers,wear,attach,make,foe,game}=require('./h.cjs');
// Timewarp Heal: when the host is destroyed Celebi comes back; reattaching it free heals the new host 2
let h=wear(make('breloom',{hpNow:1,apNow:0}),'celebi'),k=foe({phase:h.phase,owner:1});let g=game(h,k);Fx.dealDamage(g,k,h,{amount:5});
assert.deepEqual(g.players[0].freeDrones,['celebi']);
const next=make('zangoose',{hpNow:3});g=game(next);attach(g,next,'celebi',true);assert.equal(next.hpNow,5);
const plain=make('zangoose',{hpNow:3});g=game(plain);attach(g,plain,'celebi',false);assert.equal(plain.hpNow,3);   // bought, not returned: no heal
h=wear(make('breloom',{hpNow:1,apNow:0}),'zubat');k=foe({phase:h.phase,owner:1});g=game(h,k);Fx.dealDamage(g,k,h,{amount:5});assert.equal(g.players[0].freeDrones,undefined);   // only Celebi returns
// Nature's Restoration (slot 4): heal 2 an ally within 2 phases; Plants also lose a negative status; once per game
h=wear(make('breloom',{phase:0}),'celebi');const hurt=make('zangoose',{phase:1,hpNow:3}),plant=make('torterra',{phase:2,hpNow:5}),far=make('leafeon',{phase:4,hpNow:3}),en=foe({phase:0,hpNow:4});
g=game(h,hurt,plant,far,en);assert.deepEqual(Abilities.targets(g,h,4).sort(),[h.uid,hurt.uid,plant.uid].sort());
Status.add(hurt,'toxic');Abilities.resolve(g,h,4,[hurt.uid]);assert.deepEqual([hurt.hpNow,hurt.status.length],[5,1]);   // not a Plant: status stays
h.gameUsed={};g.players[0].abilities=[];Status.add(plant,'frozen');Status.add(plant,'burned');Abilities.resolve(g,h,4,[plant.uid]);assert.deepEqual([plant.hpNow,plant.status.length],[7,1]);
assert.equal(Abilities.canUse(g,h,4).reason,'Already used this game.');
assert.throws(()=>Abilities.resolve(g,h,4,[en.uid]),/Already used|legal/);
console.log('Celebi: return, free reattach and restoration passed.');
