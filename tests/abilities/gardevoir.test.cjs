const {assert,Abilities,Phase,Fx,make,foe,game,use}=require('./helpers.cjs');
// Black Hole Creation: pull any enemy into Gardevoir's phase (swapping with whoever stands there) and deal 2 damage ignoring AP
let gv=make('gardevoir'),far=foe({phase:4,apNow:9,hp:20,hpNow:20}),sitter=foe({phase:2}),g=game(gv,far,sitter);assert.equal(gv.phase,2);
use(g,gv,1,[far.uid]);assert.deepEqual([gv.epNow,far.phase,sitter.phase,far.hpNow,far.apNow],[6,2,4,18,9]);
gv=make('gardevoir');far=foe({phase:4,apNow:0,hp:20,hpNow:20});g=game(gv,far);use(g,gv,1);assert.equal(far.phase,2);   // empty lane: simple move
gv=make('gardevoir');far=foe({phase:2,hp:20,hpNow:20});g=game(gv,far);use(g,gv,1);assert.equal(far.phase,2);   // already there
// Guardian Presence: +2 AP until the round ends; enemy abilities cannot take HP below 1 (attacks still can)
gv=make('gardevoir',{hpNow:3,apNow:0});const e=foe({phase:2});g=game(gv,e);use(g,gv,2);assert.deepEqual([gv.epNow,gv.apNow,gv.tempAP,gv.tags.includes('guardian')],[5,2,2,true]);
let r=Fx.dealDamage(g,e,gv,{amount:9,ability:true});assert.deepEqual([gv.hpNow,r.destroyed],[1,false]);
r=Fx.dealDamage(g,e,gv,{amount:9,ability:true});assert.deepEqual([gv.hpNow,r.hp],[1,0]);   // still held at 1
r=Fx.dealDamage(g,e,gv,{amount:9,std:true});assert.equal(r.destroyed,true);   // a standard attack is not an ability
gv=make('gardevoir',{apNow:9});g=game(gv);use(g,gv,2);assert.deepEqual([gv.apNow,gv.tempAP],[10,1]);   // capped at 10
const buddy=make('breloom',{owner:0,phase:3});gv=make('gardevoir');g=game(gv,buddy);use(g,gv,2);assert.ok(!buddy.tempAP);   // only the same phase
console.log('Gardevoir: pull and swap, piercing damage, guardian floor passed.');
