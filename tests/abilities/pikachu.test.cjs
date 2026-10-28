const {assert,Abilities,Fx,make,foe,game,use}=require('./helpers.cjs');
// Static Discharge (Counter): attacked -> 2 direct damage to the attacker for 2 EP, once per turn
let p=make('pikachu'),a=foe({phase:0,apNow:9,hp:20,hpNow:20}),g=game(p,a);Fx.dealDamage(g,a,p,{amount:1,std:true});assert.deepEqual([a.hpNow,a.apNow,p.epNow],[18,9,3]);
Fx.dealDamage(g,a,p,{amount:1,std:true});assert.deepEqual([a.hpNow,p.epNow],[18,3]);   // same turn: once
g.turn=1;Fx.dealDamage(g,a,p,{amount:1,std:true});assert.deepEqual([a.hpNow,p.epNow],[16,1]);
g.turn=0;Fx.dealDamage(g,a,p,{amount:1,std:true});assert.equal(a.hpNow,16);   // 1 EP left: cannot pay
p=make('pikachu');g=game(p,a=foe({phase:0,hp:20,hpNow:20}));Fx.dealDamage(g,a,p,{amount:2,direct:true,noTrigger:true});assert.equal(a.hpNow,20);   // zones and poison are not attacks
// Overcharge Storm: a lane (any) that hurts non-Lightning Mechs entering it or starting their turn there, for the next round; Pikachu speeds up 1
p=make('pikachu',{phase:2});const e1=foe({phase:4,hp:20,hpNow:20}),e2=foe({phase:4,hp:20,hpNow:20,class:'Lightning'}),e3=foe({phase:1,hp:20,hpNow:20});g=game(p,e1,e2,e3);
use(g,p,2,[],{phase:4});assert.deepEqual([p.epNow,p.phase,g.hazards.length,g.hazards[0].phase,g.hazards[0].rounds],[1,1,1,4,2]);
Fx.endTurnHazards(g,1);assert.deepEqual([e1.hpNow,e2.hpNow],[20,20]);   // it does not hit at the end of a turn
Fx.startTurn(g,1);assert.deepEqual([e1.hpNow,e2.hpNow,e3.hpNow],[19,20,20]);   // start of turn, non-Lightning only
e3.phase=4;Fx.enterPhase(g,e3);assert.equal(e3.hpNow,19);   // entering
Fx.expireHazards(g);assert.equal(g.hazards.length,1);Fx.expireHazards(g);assert.equal(g.hazards.length,0);   // lasts through next round
p=make('pikachu',{phase:2});g=game(p,foe({phase:3}),foe({phase:3}),foe({phase:0}));use(g,p,2);assert.equal(g.hazards[0].phase,3);   // default: the lane with most enemies
p=make('pikachu',{phase:2});g=game(p,make('zangoose',{owner:0,phase:4,hpNow:5}));use(g,p,2,[],{phase:4});Fx.startTurn(g,0);assert.equal(g.units[1].hpNow,4);   // friendly non-Lightning Mechs too
console.log('Pikachu: counter-shock and storm zone passed.');
