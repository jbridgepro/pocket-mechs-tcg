const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Shadow Archer: +1 ATK for each enemy Mech that has attacked; passive cannot be activated
let d=make('decidueye'),a=foe({attacked:true}),b=foe({attacked:true}),c=foe(),g=game(d,a,b,c);assert.equal(Abilities.atkBonus(g,d),2);
b.attacked=false;assert.equal(Abilities.atkBonus(g,d),1);a.hpNow=0;g.units=g.units.filter(x=>x!==a);assert.equal(Abilities.atkBonus(g,d),0);
assert.equal(Abilities.canUse(g,d,1).ok,false);assert.match(Abilities.canUse(g,d,1).reason,/Passive/);
// Long Range Shot: 3 phases, 2 damage ignoring Armor
d=make('decidueye',{phase:0});a=foe({phase:3,apNow:5});c=foe({phase:4});g=game(d,a,c);assert.deepEqual(Abilities.targets(g,d,2),[a.uid]);
use(g,d,2,[a.uid]);assert.deepEqual([d.epNow,a.apNow,a.hpNow],[3,5,8]);
assert.throws(()=>use(g,d,2,[c.uid]),/legal targets/);
// destroyed enemies cannot be chosen
a.hpNow=0;assert.equal(Abilities.canUse(game(d,a),d,2).ok,false);
console.log('Decidueye: ATK passive, long range shot, range and armor bypass passed.');
