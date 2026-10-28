const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Pulse Punch Blitz: a standard attack on up to 2 enemies in range; counts as the Mech's attack; once per round
let h=make('hitmonchan'),a=foe({phase:h.phase,apNow:0,hp:20,hpNow:20}),b=foe({phase:h.phase+1,apNow:0,hp:20,hpNow:20}),far=foe({phase:4}),g=game(h,a,b,far);
use(g,h,1,[a.uid]);assert.deepEqual([h.epNow,a.hpNow,b.hpNow,h.attacked,g.players[0].attacks],[1,15,15,true,[h.phase]]);   // second target filled in; ATK 5 each
g.players[0].abilities=[];h.epNow=5;assert.equal(Abilities.canUse(g,h,1).reason,'Already attacked in this phase.');
h=make('hitmonchan',{attacked:true});g=game(h,a);assert.equal(Abilities.canUse(g,h,1).reason,'Already attacked in this phase.');
h=make('hitmonchan');Status.add(h,'burned');g=game(h,a);assert.match(Abilities.canUse(g,h,1).reason,/burned/);
h=make('hitmonchan');a=foe({phase:h.phase,apNow:0,hp:20,hpNow:20});g=game(h,a);use(g,h,1,[a.uid],{exact:true});assert.equal(a.hpNow,15);
// Undispleted Fist: after a successful attack, restore 2 AP for 3 EP, once per round
h=make('hitmonchan',{apNow:1,epNow:3});a=foe({phase:h.phase,apNow:0,hp:20,hpNow:20});g=game(h,a);Fx.dealDamage(g,h,a,{amount:2,std:true});assert.deepEqual([h.apNow,h.epNow],[3,0]);
h=make('hitmonchan',{apNow:1,epNow:2});g=game(h,a);Fx.dealDamage(g,h,a,{amount:2,std:true});assert.equal(h.apNow,1);   // cannot pay
h=make('hitmonchan',{apNow:4,epNow:3});g=game(h,a);Fx.dealDamage(g,h,a,{amount:2,std:true});assert.equal(h.epNow,3);   // AP already full: nothing to restore
h=make('hitmonchan',{apNow:1,epNow:9});g=game(h,a);Fx.dealDamage(g,a,h,{amount:2,std:true});assert.deepEqual([h.apNow,h.epNow],[0,9]);   // being hit does not count: only after its own attack
h=make('hitmonchan',{apNow:1,epNow:9});g=game(h,a);Fx.dealDamage(g,h,a,{amount:1,std:true});Fx.dealDamage(g,h,a,{amount:1,std:true});assert.equal(h.epNow,6);   // once per round
console.log('Hitmonchan: double punch and armor recovery passed.');
