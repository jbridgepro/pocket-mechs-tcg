const {assert,Abilities,Status,Fx,make,foe,game,use}=require('./helpers.cjs');
// Moonlit Guard: +1 AP per enemy within 1 phase, spent first; hidden from higher-phase attackers while AP >= 3
let u=make('umbreon'),e1=foe({phase:u.phase,apNow:0}),e2=foe({phase:u.phase-1,apNow:0}),g=game(u,e1,e2);
let r=Fx.dealDamage(g,e1,u,{amount:2});assert.deepEqual([r.ap,r.hp,u.apNow],[2,0,8]);   // two bonus AP soaked it; real AP untouched
r=Fx.dealDamage(g,e1,u,{amount:5});assert.deepEqual([r.ap,u.apNow],[5,5]);   // 2 bonus + 3 real
r=Fx.dealDamage(g,e1,u,{amount:5,ignoreAP:true});assert.equal(r.hp,5);
u=make('umbreon');g=game(u,foe({phase:u.phase+3,apNow:0}));r=Fx.dealDamage(g,g.units[1],u,{amount:6});assert.equal(r.ap,6);   // no enemies nearby: no bonus
const high=foe({phase:u.phase+1}),low=foe({phase:u.phase-1});g=game(u,high,low);
assert.deepEqual([Abilities.canTarget(g,high,u),Abilities.canTarget(g,low,u)],[false,true]);
u.apNow=0;assert.equal(Abilities.canTarget(g,high,u),true);   // 0 AP + 2 bonus (two adjacent enemies) is below 3
u=make('umbreon',{apNow:0});g=game(u,foe({phase:u.phase+1}));assert.equal(Abilities.canTarget(g,g.units[1],u),true);   // AP 0 + 1 bonus < 3
assert.equal(Abilities.canUse(g,u,1).ok,false);
// Shadow Bind: cannot move or use abilities (not the standard attack)
u=make('umbreon');const t=foe({phase:u.phase,id:'asset-breloom',epNow:5});g=game(u,t);use(g,u,2);
assert.deepEqual([u.epNow,Status.has(t,'bound'),Abilities.canUse(g,t,1).ok,Fx.shiftOptions(g,t,{max:1,dir:'any'}).length,Status.blocker(t,'attack')],[4,true,false,0,undefined]);
assert.ok(Fx.shiftOptions(g,t,{max:1,dir:'any'},null,true).length>0);   // forced moves still work on a Bound Mech
console.log('Umbreon: bonus AP, stealth threshold, bind passed.');
