const {assert,Status,Fx,make,foe,game}=require('./h.cjs');
const Defs=require('../../../dist/rules/card-defs.js');
// Thermal: halves ATK damage from Pyro and Lightning (rounded down); no Overheated/Burned from anyone
let t=make('breloom',{armor:'thermal',apNow:0,hp:30,hpNow:30}),pyro=foe({class:'Pyro',owner:1}),combat=foe({owner:1}),g=game(t,pyro,combat);
assert.equal(Fx.dealDamage(g,pyro,t,{amount:7,std:true}).amount,3);assert.equal(Fx.dealDamage(g,foe({class:'Lightning',owner:1}),t,{amount:5,std:true}).amount,2);assert.equal(Fx.dealDamage(g,combat,t,{amount:7,std:true}).amount,7);
assert.deepEqual([Status.add(t,'burned',{src:combat}),Status.add(t,'overheated'),Status.add(t,'frozen',{src:combat})],[false,false,true]);
// Cryo: no Frozen or Slowed from Arctic Mechs only
t=make('breloom',{armor:'cryo'});assert.deepEqual([Status.add(t,'frozen',{src:{class:'Arctic'}}),Status.add(t,'slowed',{src:{class:'Arctic'}}),Status.add(t,'frozen',{src:{class:'Pyro'}}),Status.add(t,'slowed')],[false,false,true,true]);
// Hydro: Aqua attacks deal 0 (R-026); no Corrosion/Toxic/Toxin/Drenched from Aqua or Toxic Mechs only
t=make('breloom',{armor:'hydro',apNow:0});const aqua=foe({class:'Aqua',owner:1});g=game(t,aqua);assert.equal(Fx.dealDamage(g,aqua,t,{amount:9,std:true}).amount,0);
for(const n of ['corrosion','toxic','toxin','drenched'])assert.deepEqual([Status.add(make('breloom',{armor:'hydro'}),n,{src:{class:'Toxic'}}),Status.add(make('breloom',{armor:'hydro'}),n,{src:{class:'Aqua'}}),Status.add(make('breloom',{armor:'hydro'}),n,{src:{class:'Insect'}})],[false,false,true],n);
// market data: names, costs, class bonus lists as printed
assert.deepEqual(['thermal','cryo','hydro'].map(k=>[Defs.market[k].cost,Defs.market[k].classes]),[[3,['Pyro','Lightning']],[3,['Arctic']],[4,['Aqua','Toxic']]]);
assert.equal(Object.keys(Defs.market).length,16);
console.log('Armors: damage reduction and class-limited immunities passed.');
