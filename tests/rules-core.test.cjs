const assert=require('node:assert/strict');
const Status=require('../dist/rules/status.js'),Fx=require('../dist/rules/effects.js'),Abilities=require('../dist/rules/abilities.js'),Defs=require('../dist/rules/card-defs.js');
const unit=(o={})=>({uid:'u'+Math.random(),id:'x',name:'X',class:'Combat',owner:0,phase:1,printedPhase:2,atk:4,hp:6,hpNow:6,ap:4,apNow:4,epNow:5,roundBuff:0,...o});
const game=(...units)=>({stage:'play',round:1,turn:0,log:[],units,players:[0,1].map(()=>({vp:0,scrap:0,discard:[],abilities:[],pilot:'Crimson'}))});

// status: stacking, armor immunity, duration counts the victim's own turns
let u=unit();assert.equal(Status.add(u,'frozen',{rounds:2}),true);Status.add(u,'frozen',{rounds:1,stacks:2});
assert.deepEqual(u.status,[{name:'frozen',rounds:2,stacks:3}]);
Status.tick([u],1);assert.equal(Status.has(u,'frozen'),true);Status.tick([u],0);Status.tick([u],0);assert.equal(Status.has(u,'frozen'),false);
// armor immunity is limited to the classes the card names
assert.equal(Status.add(unit({armor:'cryo'}),'frozen',{src:{class:'Arctic'}}),false);assert.equal(Status.add(unit({armor:'cryo'}),'frozen',{src:{class:'Pyro'}}),true);assert.equal(Status.add(unit({armor:'cryo'}),'frozen'),true);
assert.equal(Status.add(unit({armor:'hydro'}),'corrosion',{src:{class:'Toxic'}}),false);assert.equal(Status.add(unit({armor:'hydro'}),'corrosion',{src:{class:'Draconic'}}),true);
u=unit();Status.add(u,'burned');Status.cleanse(u);assert.equal(Status.has(u,'burned'),false);

// damage pipeline: AP before HP, ignoreAP, direct, armor matrix
let a=unit(),t=unit({owner:1,phase:1,apNow:3,printedPhase:2}),g=game(a,t);
let r=Fx.dealDamage(g,a,t,{amount:5});assert.deepEqual([r.ap,r.hp,t.apNow,t.hpNow],[3,2,0,4]);
t=unit({owner:1,apNow:3});g=game(a,t);r=Fx.dealDamage(g,a,t,{amount:2,ignoreAP:true});assert.deepEqual([r.ap,r.hp,t.apNow],[0,2,3]);
t=unit({owner:1,apNow:3});g=game(a,t);r=Fx.dealDamage(g,a,t,{amount:5,ignoreAP:1});assert.deepEqual([r.ap,r.hp],[2,3]);
t=unit({owner:1,apNow:3});g=game(a,t);r=Fx.dealDamage(g,a,t,{amount:4,direct:true});assert.deepEqual([r.ap,r.hp,t.apNow],[0,4,3]);
t=unit({owner:1,armor:'thermal',apNow:0});g=game(unit({class:'Pyro'}),t);r=Fx.dealDamage(g,g.units[0],t,{amount:5});assert.equal(r.amount,2);
t=unit({owner:1,armor:'hydro',apNow:0});g=game(unit({class:'Aqua'}),t);r=Fx.dealDamage(g,g.units[0],t,{amount:9});assert.equal(r.hp,0);

// kills: unit leaves play, goes to the owner's discard, killer scores (+1 for a drone), pilot scrap, win check
a=unit();t=unit({owner:1,hpNow:1,apNow:0,support:'zubat'});g=game(a,t);g.players[0].pilot='Don Giovanni';g.players[0].vp=12;
r=Fx.dealDamage(g,a,t,{amount:3});assert.equal(r.destroyed,true);assert.equal(g.units.length,1);assert.equal(g.players[1].discard.length,1);
assert.deepEqual([g.players[0].vp,g.players[0].scrap,g.stage,g.winner],[15,2,'finished',0]);

// trigger bus: once per turn, and recoil damage does not re-trigger the other unit's recoil
Defs.defs['test-recoil']={passives:[{on:'afterDamage',oncePer:'turn',if:(g,u,c)=>c.target.uid===u.uid,to:'attacker',effects:[{damage:2,direct:true}]}]};
a=unit({id:'test-recoil',owner:0});t=unit({id:'test-recoil',owner:1,apNow:0});g=game(a,t);
Fx.dealDamage(g,a,t,{amount:1});assert.deepEqual([a.hpNow,t.hpNow],[4,5]);   // t hit for 1, recoils 2 at a; a does not bounce it back
Fx.dealDamage(g,a,t,{amount:1});assert.deepEqual([a.hpNow,t.hpNow],[4,4]);   // t already recoiled this turn
g.turn=1;Fx.dealDamage(g,t,a,{amount:1});assert.ok(g.units.every(x=>x.hpNow>0)&&(g._depth||0)===0);

// abilities: Breloom through the shared API
const breloom=o=>unit({id:'asset-breloom',name:'Breloom',epNow:5,...o});
a=breloom();t=unit({owner:1,phase:2,apNow:1,hpNow:8});g=game(a,t);
assert.deepEqual(Abilities.targets(g,a,1),[t.uid]);assert.equal(Abilities.canUse(g,a,3).ok,false);
let ev=Abilities.resolve(g,a,1,[t.uid]);
assert.deepEqual([a.epNow,t.apNow,t.hpNow,t.roundBuff],[3,0,7,-1]);assert.ok(ev.some(e=>e.type==='damage'&&e.ap===1));
assert.match(Abilities.canUse(g,a,2).reason,/already used/);
g.players[0].abilities=[];t.hpNow=3;a.hpNow=3;Abilities.resolve(g,a,2,[t.uid]);
assert.deepEqual([g.units.length,a.hpNow,a.epNow],[1,5,0]);
// legality: frozen, range, EP, unknown target
a=breloom();Status.add(a,'frozen');t=unit({owner:1,phase:3});g=game(a,t);assert.match(Abilities.canUse(g,a,1).reason,/frozen/);
a=breloom();g=game(a,t);assert.match(Abilities.canUse(g,a,1).reason,/No legal target/);
t.phase=2;a.epNow=1;assert.match(Abilities.canUse(g,a,1).reason,/EP/);
a.epNow=5;assert.throws(()=>Abilities.resolve(g,a,1,['nope']));
assert.deepEqual(Abilities.describe(a),{ability:'Spore Launcher (2 EP)',effect:Defs.get('asset-breloom').abilities[0].text,ability2:'Mushroom Stomp (3 EP)',effect2:Defs.get('asset-breloom').abilities[1].text});
console.log('Rules core: status, damage pipeline, kills, triggers, and shared abilities passed.');

// engine integration: generic ability action, frozen attackers, status expiry on the victim's turn, events for the UI
const {create,apply}=require('../dist/pvp-engine');
const deck=Array.from({length:10},(_,i)=>({id:i===0?'asset-breloom':'c'+i,name:i===0?'Breloom':'M'+i,class:'Combat',atk:4,hp:7,ap:6,ep:5,sp:3,cost:3,speed:2,art:''}));
let e=create(deck,()=>0.99);for(const i of [0,1])e=apply(e,i,{type:'draft',ids:e.players[i].draft.slice(1,4).map(c=>c.id)});
assert.match(e.players[0].hand.find(c=>c.id==='asset-breloom').ability,/Spore Launcher/);
e=apply(e,0,{type:'deploy',id:'asset-breloom',phase:1});e=apply(e,0,{type:'end'});e=apply(e,1,{type:'deploy',id:e.players[1].hand[1].id,phase:1});e=apply(e,1,{type:'end'});
const me=e.units.find(x=>x.owner===0),foe=e.units.find(x=>x.owner===1);
let used=apply(e,0,{type:'ability',attacker:me.uid,targets:[foe.uid],slot:1});assert.ok(used.events.some(x=>x.type==='damage'));assert.equal(apply(used,0,{type:'shift',attacker:me.uid,phase:0}).events.length,0);
e.units.find(x=>x.uid===me.uid).status=[{name:'frozen',rounds:1,stacks:1}];
assert.throws(()=>apply(e,0,{type:'attack',attacker:me.uid,target:foe.uid}),/frozen/);assert.throws(()=>apply(e,0,{type:'ability',attacker:me.uid,targets:[foe.uid],slot:1}),/frozen/);
e=apply(e,0,{type:'end'});assert.equal(e.units.find(x=>x.uid===me.uid).status.length,0);
console.log('Engine: generic ability action, frozen gate, status expiry and events passed.');
