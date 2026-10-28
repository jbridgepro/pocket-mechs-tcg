const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Oceanic Rescue Beacon: takes an attack aimed at a friendly Mech within its range, using its own AP, for 2 EP and +2 Scrap
let d=make('dragonite'),ally=make('breloom',{owner:0,phase:1,apNow:0}),att=foe({phase:1,apNow:0}),g=game(d,ally,att);
let r=Fx.dealDamage(g,att,ally,{amount:5,std:true});assert.deepEqual([ally.hpNow,d.apNow,d.hpNow,d.epNow,g.players[0].scrap,r.amount],[ally.hp,3,d.hp,2,2,0]);   // 8 AP soaks 5
const far=make('breloom',{owner:0,phase:2,apNow:0});g=game(make('dragonite'),far,att);Fx.dealDamage(g,att,far,{amount:5,std:true});assert.equal(far.hpNow,far.hp-5);   // two phases away: no
d=make('dragonite',{epNow:1});g=game(d,ally,att);Fx.dealDamage(g,att,ally,{amount:2,std:true});assert.equal(ally.hpNow,ally.hp-2);   // cannot pay 2 EP
d=make('dragonite');g=game(d,ally);const mine=foe({phase:1});Fx.dealDamage(g,ally,mine,{amount:2,std:true});assert.equal(d.apNow,8);   // never shields enemies from us
d=make('dragonite');g=game(d,ally,att);Fx.dealDamage(g,att,d,{amount:2,std:true});assert.equal(d.epNow,4);   // its own hits are not redirected
d=make('dragonite',{apNow:0,hpNow:3});const safe=ally.hpNow;g=game(d,ally,att);Fx.dealDamage(g,att,ally,{amount:9,std:true});assert.equal(g.units.includes(d),false);assert.equal(ally.hpNow,safe);   // it can fall instead of the friend
// Draconic Acceleration: any phase 1-5 for 3 EP, once per round
d=make('dragonite');g=game(d);use(g,d,2,[],{phase:4});assert.deepEqual([d.phase,d.epNow],[4,1]);g.players[0].abilities=[];d.epNow=4;assert.equal(Abilities.canUse(g,d,2).reason,'Already used this round.');
d=make('dragonite',{phase:2});g=game(d,make('breloom',{owner:0,phase:0}),make('zangoose',{owner:0,phase:1}),make('leafeon',{owner:0,phase:3}),make('torterra',{owner:0,phase:4}));assert.equal(Abilities.canUse(g,d,2).reason,'No open phase to move to.');
console.log('Dragonite: damage redirection, costs and acceleration passed.');
