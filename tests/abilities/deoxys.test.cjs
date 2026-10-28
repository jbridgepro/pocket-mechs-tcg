const {assert,Abilities,Fx,Triggers,make,foe,game,use}=require('./helpers.cjs');
// DNA Overcharge: +2 ATK, double damage dealt, 3 AP and 3 HP lost at the end of the round
let d=make('deoxys'),t=foe({phase:d.phase,apNow:0,hp:30,hpNow:30}),g=game(d,t);use(g,d,1);assert.deepEqual([d.epNow,d.roundBuff,d.tags],[2,2,['dna']]);
let r=Fx.dealDamage(g,d,t,{amount:5,std:true});assert.equal(r.amount,10);
r=Fx.dealDamage(g,d,d,{amount:2,direct:true,noTrigger:true});assert.equal(r.amount,2);   // not applied to passive damage
const plain=make('deoxys');g=game(plain,t);r=Fx.dealDamage(g,plain,t,{amount:5,std:true});assert.equal(r.amount,5);
d.apNow=5;d.hpNow=8;g=game(d,foe());Triggers.fire(g,'endRound',{});assert.deepEqual([d.apNow,d.hpNow],[2,5]);
d=make('deoxys',{tags:['dna'],apNow:1,hpNow:2});g=game(d,foe());Triggers.fire(g,'endRound',{});assert.deepEqual([d.apNow,g.units.length,g.players[1].vp],[0,1,2]);   // it can destabilise itself to death: the opponent scores
// Quantum Reconstruction: one form, once
const forms={defense:{hp:12,ap:9,atk:3,epNow:2,phase:3},attack:{hp:7,ap:4,atk:10,epNow:3,sp:2,phase:1},speed:{hp:6,ap:3,atk:7,epNow:2,phase:0}};
for(const [f,e] of Object.entries(forms)){
  d=make('deoxys',{phase:1});g=game(d);assert.deepEqual(Abilities.questions(g,d,2)[0].options.map(o=>o.value),['defense','attack','speed']);use(g,d,2,[],{form:f});
  assert.deepEqual([d.hp,d.apNow,d.atk,d.epNow,d.phase,d.form],[e.hp,e.ap,e.atk,e.epNow,e.phase,f],f);
}
d=make('deoxys',{phase:1,sp:5});g=game(d);use(g,d,2,[],{form:'attack'});assert.equal(d.sp,2);
d=make('deoxys',{hpNow:1});g=game(d);use(g,d,2,[],{form:'speed'});assert.equal(d.hpNow,1);   // never reduced below 1
d=make('deoxys');g=game(d);use(g,d,2);assert.equal(d.form,'defense');   // default form when unanswered
g.players[0].abilities=[];d.epNow=9;assert.equal(Abilities.canUse(g,d,2).reason,'Already reconstructed.');
d=make('deoxys',{phase:0});g=game(d);use(g,d,2,[],{form:'speed'});assert.equal(d.phase,0);   // cannot accelerate past Phase 1
console.log('Deoxys: overcharge doubling, backlash and forms passed.');
