// Batch A hooks as the PvP engine applies them: any-range, hidden Mechs, bonus attacks, jumps, end-of-round triggers, ATK passives.
const {assert,make,foe,mechs}=require('./helpers.cjs');
const {create,apply}=require('../../dist/pvp-engine.js');
const start=(...units)=>{const g=create(mechs.slice(0,8).map(c=>({...c})),()=>0.5);g.stage='play';g.turn=0;g.units=units;return g};
const act=(g,who,a)=>apply(g,who,a);
const cur=(g,u)=>g.units.find(x=>x.uid===u.uid);

// Zangoose: Feral Claw Rage lets a standard attack reach any phase
let z=make('zangoose',{phase:0}),far=foe({phase:4,apNow:0}),g=start(z,far);
assert.throws(()=>act(g,0,{type:'attack',attacker:z.uid,target:far.uid}),/legal attacker/);
g=act(g,0,{type:'ability',attacker:z.uid,slot:1,targets:[]});g=act(g,0,{type:'attack',attacker:z.uid,target:far.uid});assert.ok(cur(g,far).hpNow<10);
// Greninja: cannot be attacked until it has attacked; then it can
let gr=make('greninja',{phase:0,owner:1}),e=make('breloom',{phase:0,owner:0});g=start(e,gr);
assert.throws(()=>act(g,0,{type:'attack',attacker:e.uid,target:gr.uid}),/legal attacker/);
g=act(g,0,{type:'end'});g=act(g,1,{type:'attack',attacker:gr.uid,target:e.uid});g=act(g,1,{type:'end'});   // Greninja attacked in round 1; round 2 resets
assert.throws(()=>act(g,0,{type:'attack',attacker:e.uid,target:gr.uid}),/legal attacker/);
// Lugia at Phase 1: Aero Blast grants one additional standard attack; a third is refused
let l=make('lugia'),t=foe({phase:0,hpNow:30,hp:30,apNow:9});g=start(l,t);
g=act(g,0,{type:'ability',attacker:l.uid,slot:1,targets:[t.uid]});assert.equal(cur(g,l).bonusAttacks,1);
g=act(g,0,{type:'attack',attacker:l.uid,target:t.uid});g=act(g,0,{type:'attack',attacker:l.uid,target:t.uid});assert.throws(()=>act(g,0,{type:'attack',attacker:l.uid,target:t.uid}),/legal attacker/);   // normal + bonus, then done
let l2=make('lugia'),t2=foe({phase:0,hpNow:30,hp:30,apNow:9}),g2=start(l2,t2);g2=act(g2,0,{type:'attack',attacker:l2.uid,target:t2.uid});
assert.throws(()=>act(g2,0,{type:'attack',attacker:l2.uid,target:t2.uid}),/legal attacker/);   // no bonus without the ability
// Blaziken: overheated kill grants a two-phase jump over an occupied phase
let b=make('blaziken',{phase:3}),ally=make('breloom',{phase:2,owner:0}),prey=foe({phase:3,hpNow:1,apNow:0});g=start(b,ally,prey);
g=act(g,0,{type:'ability',attacker:b.uid,slot:2,targets:[]});assert.equal(cur(g,b).phase,1);
b=make('blaziken',{phase:3,tags:['overheat']});g=start(b,make('breloom',{phase:2,owner:0}),foe({phase:3,hpNow:1,apNow:0}));
g=act(g,0,{type:'attack',attacker:b.uid,target:g.units.find(x=>x.owner===1).uid});assert.equal(cur(g,b).jump,2);
g=act(g,0,{type:'shift',attacker:b.uid,phase:1});assert.deepEqual([cur(g,b).phase,cur(g,b).jump],[1,0]);
// ... and without the jump a 2-phase shift is refused
b=make('blaziken',{phase:3});g=start(b);assert.throws(()=>act(g,0,{type:'shift',attacker:b.uid,phase:1}),/adjacent/);
// Heracross: backlash at the end of the round (player 2 ends it); tags, bonus attacks and jumps reset
let h=make('heracross'),dummy=foe({phase:4});g=start(h,dummy);g=act(g,0,{type:'ability',attacker:h.uid,slot:1,targets:[]});
g=act(g,0,{type:'end'});assert.equal(cur(g,h).hpNow,6);g=act(g,1,{type:'end'});assert.deepEqual([cur(g,h).hpNow,cur(g,h).tags,cur(g,h).roundBuff],[5,[],0]);
// Decidueye: standard attack gains +1 ATK per enemy that has attacked
let d=make('decidueye'),att=foe({phase:2,attacked:true}),vic=foe({phase:2,hp:30,hpNow:30,apNow:0});d.phase=2;d.printedPhase=3;g=start(d,att,vic);
const base=require('../../dist/deploy-policy.js').effectiveAttack(d);g=act(g,0,{type:'attack',attacker:d.uid,target:vic.uid});assert.equal(30-cur(g,vic).hpNow,base+1);
console.log('Engine hooks: reach, stealth, bonus attack, jump, end-of-round triggers, ATK passive passed.');
