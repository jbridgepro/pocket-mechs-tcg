// Drones and armor through the PvP engine: market, purchases, free returns, salvage, entanglement, forced attacks.
const {assert,make,foe,mechs,Status}=require('./h.cjs');
const {create,apply,market}=require('../../../dist/pvp-engine.js');
const start=(turn,...units)=>{const g=create(mechs.slice(0,8).map(c=>({...c})),()=>0.5);g.stage='play';g.turn=turn;g.units=units;return g};
const act=(g,who,a)=>apply(g,who,a),cur=(g,u)=>g.units.find(x=>x.uid===u.uid);

// The market sells all 13 drones and 3 armors at their printed cost
const costs={aipom:4,glalie:3,celebi:3,diglett:4,falinks:2,flaaffy:7,flapple:3,hoothoot:2,raboot:4,reuniclus:7,spinarak:4,squirtle:6,zubat:5,thermal:3,cryo:3,hydro:4};
assert.deepEqual(Object.fromEntries(Object.entries(market).map(([k,v])=>[k,v.cost])),costs);
// Buying: pays the printed cost, one drone per Mech, class synergy +3/+3, attach effects run
for(const [key,cost] of Object.entries(costs).filter(([k])=>market[k].kind==='support')){
  const host=make('breloom',{phase:2,class:market[key].class}),g=start(0,host);g.players[0].scrap=10;const hp=host.hpNow,atk=host.atk;
  const g2=act(g,0,{type:'attach',host:host.uid,item:key});assert.equal(g2.players[0].scrap,10-cost,key);assert.deepEqual([cur(g2,host).support,cur(g2,host).atk,cur(g2,host).hp],[key,atk+3,host.hp+3],key);
  g2.players[0].scrap=10;assert.throws(()=>act(g2,0,{type:'attach',host:host.uid,item:'zubat'}),/already has support/);
}
assert.throws(()=>act((()=>{const h=make('breloom');const g=start(0,h);g.players[0].scrap=1;return g})(),0,{type:'attach',host:'x',item:'flaaffy'}),/Choose one|Scrap/);
// Armor: +6 AP for a matching class, +3 otherwise
let pk=make('pikachu',{phase:0}),g=start(0,pk);g.players[0].scrap=10;g=act(g,0,{type:'attach',host:pk.uid,item:'thermal'});assert.equal(cur(g,pk).apNow,pk.apNow+6);
// Glalie's attach effect (+2 AP, +1 with armor) and Flaaffy's temporary AP
let bl=make('breloom',{phase:2,apNow:2,armor:'cryo'});g=start(0,bl);g.players[0].scrap=10;g=act(g,0,{type:'attach',host:bl.uid,item:'glalie'});assert.equal(cur(g,bl).apNow,5);
// Celebi: comes back free when its host dies and heals the next host
let host=make('breloom',{phase:2,support:'celebi',hpNow:1,apNow:0}),killer=make('zangoose',{owner:1,phase:2,apNow:0});g=start(1,host,killer);
g=act(g,1,{type:'attack',attacker:killer.uid,target:host.uid});assert.deepEqual([g.units.length,g.players[0].freeDrones],[1,['celebi']]);
g=act(g,1,{type:'end'});let next=make('lugia',{phase:3,hpNow:3});g.units.push(next);g.players[0].scrap=0;g=act(g,0,{type:'attach',host:next.uid,item:'celebi'});
assert.deepEqual([g.players[0].scrap,cur(g,next).hpNow,g.players[0].freeDrones],[0,5,[]]);
// Aipom salvages armor lost with a dead host
g=start(0,make('breloom',{phase:2}));g.players[0].equipDiscard=['hydro'];g.players[0].scrap=9;const tgt=g.units[0];g=act(g,0,{type:'attach',host:tgt.uid,item:'aipom'});
assert.deepEqual([cur(g,tgt).armor,g.players[0].scrap,g.players[0].equipDiscard],['hydro',5,[]]);
// Spinarak: an attacked Mech cannot move
let spin=make('breloom',{phase:2,support:'spinarak'}),prey=make('zangoose',{owner:1,phase:2,hp:30,hpNow:30,apNow:0});g=start(0,spin,prey);g=act(g,0,{type:'attack',attacker:spin.uid,target:prey.uid});
g=act(g,0,{type:'end'});assert.throws(()=>act(g,1,{type:'shift',attacker:prey.uid,phase:3}),/entangled/);
// Zubat's Sonic Confusion forces the victim's attack onto the Mech you choose
let zb=make('breloom',{phase:2,support:'zubat'}),en=make('zangoose',{owner:1,phase:2,hp:30,hpNow:30,apNow:0}),mine2=make('lugia',{phase:3}),dec=make('leafeon',{owner:1,phase:3,hp:30,hpNow:30,apNow:0});g=start(0,zb,mine2,en,dec);
g=act(g,0,{type:'ability',attacker:zb.uid,slot:4,targets:[en.uid],choices:{forced:dec.uid}});assert.equal(Status.get(cur(g,en),'confused').at,dec.uid);
g=act(g,0,{type:'end'});assert.throws(()=>act(g,1,{type:'attack',attacker:en.uid,target:mine2.uid}),/legal attacker/);g=act(g,1,{type:'attack',attacker:en.uid,target:dec.uid});assert.ok(cur(g,dec).hpNow<30);   // it hits its own ally
// Zubat no longer special-cased in the engine: its passive removes the extra AP
let z2=make('breloom',{phase:2,support:'zubat'}),t2=make('zangoose',{owner:1,phase:2,apNow:5,hp:30,hpNow:30});g=start(0,z2,t2);g=act(g,0,{type:'attack',attacker:z2.uid,target:t2.uid});assert.equal(cur(g,t2).apNow,0);   // ATK 4 soaked by 4 AP, plus 1 more removed
// drone abilities show up as extra slots in the ability action
let cb=make('breloom',{phase:2,support:'celebi'}),hurt=make('zangoose',{phase:3,hpNow:3});g=start(0,cb,hurt);g=act(g,0,{type:'ability',attacker:cb.uid,slot:4,targets:[hurt.uid]});assert.equal(cur(g,hurt).hpNow,5);
assert.throws(()=>act(g,0,{type:'ability',attacker:cb.uid,slot:4,targets:[hurt.uid]}),/Already used this game/);
console.log('Engine drones: market, purchases, free returns, salvage, entanglement and forced attacks passed.');
