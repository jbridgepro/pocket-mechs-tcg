const {assert,Fx,Triggers,wear,attach,make,foe,game}=require('./h.cjs');
// Thundercloud Shield: 2 temporary AP on deployment
let h=make('breloom',{apNow:3}),g=game(h);attach(g,h,'flaaffy');assert.deepEqual([h.apNow,h.tempAP],[5,2]);
// Overcharge Booster: at the start of the round pay 1 EP; this round the host's attacks deal +1 unavoidable damage
h=wear(make('breloom',{epNow:3}),'flaaffy');let t=foe({phase:h.phase,apNow:9,hp:30,hpNow:30});g=game(h,t);Fx.startTurn(g,0);assert.deepEqual([h.epNow,h.tags],[2,['overboost']]);
Fx.dealDamage(g,h,t,{amount:3,std:true});assert.deepEqual([t.apNow,t.hpNow],[6,29]);   // 3 into AP, 1 straight to HP
Fx.dealDamage(g,h,t,{amount:3,ability:true});assert.deepEqual([t.apNow,t.hpNow],[3,28]);
Fx.dealDamage(g,t,h,{amount:1,std:true});assert.equal(t.hpNow,28);   // only the host's attacks
h=wear(make('breloom',{epNow:0}),'flaaffy');g=game(h,t);Fx.startTurn(g,0);assert.deepEqual(h.tags||[],[]);
t=foe({phase:h.phase,apNow:9,hp:30,hpNow:30});Fx.dealDamage(g,h,t,{amount:3,std:true});assert.equal(t.hpNow,30);
h=wear(make('breloom',{epNow:3}),'flaaffy');t=foe({phase:h.phase,apNow:0,hp:30,hpNow:2});g=game(h,t);Fx.startTurn(g,0);Fx.dealDamage(g,h,t,{amount:5,std:true});assert.equal(g.units.length,1);   // a kill still ends cleanly
console.log('Flaaffy: shield and overcharge booster passed.');
