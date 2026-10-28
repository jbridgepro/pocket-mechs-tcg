(function(root){
'use strict';
// One entry per card id. abilities[] map to ability slots 1 and 2 (text is the verified printed text);
// passives[] are trigger handlers or stat hooks. Entries are added batch by batch after their rulings are approved.
// Effect keys: damage, heal, restoreAP, buff, stat, status, tag, extraAttack, jump, shift, to:'self', if:{...}. See effects.js.
const node=typeof module!=='undefined'&&module.exports;
const Phase=node?require('../deploy-policy.js'):root.DeployPolicy;
const V='2026-10-28';
const defs={
  'asset-breloom':{verified:{date:V,rulings:[]},abilities:[
    {name:'Spore Launcher',fx:'spore',cost:2,range:1,text:"Deal 2 ATK damage to the target. If the target is within 1 Speed Phase of this mech, reduce its ATK by 1 until the end of the round.",
      effects:[{damage:2},{buff:{atk:-1},if:{within:1}}]},
    {name:'Mushroom Stomp',fx:'stomp',cost:3,range:1,text:"Deal 4 ATK damage to the target. If this attack defeats the target, restore 2 HP to this mech.",
      effects:[{damage:4},{heal:2,to:'self',if:'killed'}]}
  ]},
  'asset-blaziken':{verified:{date:V,rulings:['R-027']},
    passives:[{on:'afterKill',if:(g,u,c)=>c.source.uid===u.uid&&!!u.tags?.includes('overheat'),effects:[{jump:2}]}],
    abilities:[
    {name:'Blazing Combat',cost:3,range:1,count:'all',text:"Deal 2 damage to each enemy within range. If this mech has 3 or more Armor Points, this attack gains +2 ATK and ignores 1 Armor Point from each target. (Cost: 3 EP)",
      effects:[{damage:2,if:{selfAP:{max:2}}},{damage:4,ignoreAP:1,if:{selfAP:{min:3}}}]},
    {name:'Overheat Acceleration',cost:5,target:'self',text:"This mech gains +2 Speed Phase and +2 ATK until the end of the round. If this mech defeats an enemy, it may move up to 2 Speed Phases. (Cost: 5 EP)",
      effects:[{buff:{atk:2}},{tag:'overheat'},{shift:{max:2,dir:'accel'}}]}
  ]},
  'asset-charizard':{verified:{date:V,rulings:['R-028','R-029']},abilities:[
    {name:'Draconic Inferno',cost:3,range:1,count:'all',extra:{max:3},text:"Deal 2 damage to each enemy within range. If this mech has at least 1 Energy Point, the damage dealt is increased by 1 for each Energy Point spent. (Cost: 3 EP)",
      effects:[{damage:2,extra:1}]},
    {name:'Sky Reign Blitz',cost:6,target:'self',once:'round',text:"Once per turn, you may move this mech up to 2 Speed Phases forward. While in the same Speed Phase as the target, this mech gains +2 ATK and +2 HP. (Cost: 6 EP)",
      effects:[{shift:{max:2,dir:'accel'}},{buff:{atk:2},if:{enemyInPhase:true}},{heal:2,if:{enemyInPhase:true}}]}
  ]},
  'asset-chien-pao':{verified:{date:V,rulings:['R-030']},abilities:[
    {name:'Avalanche Leap',cost:1,target:'self',once:'round',text:"Once per round, Chien Pao may change its Speed Phase by 1 (up or down). If this ability is used to move to Phase 1, it gains +2 ATK for this round.",
      effects:[{shift:{max:1,dir:'any'},required:true},{buff:{atk:2},if:{selfPhase:0}}]},
    {name:'Snowstorm Ambush',cost:3,range:1,text:"Deal 5 damage to target Mech within your current Speed Phase range. If the target has lower AP than your ATK, it becomes 'Frozen' (cannot attack next round).",
      effects:[{damage:5},{status:'frozen',rounds:1,if:{targetAPBelowAtk:true}}]}
  ]},
  'asset-talonflame':{verified:{date:V,rulings:['R-014','R-030']},abilities:[
    {name:'Sky Strike',cost:1,target:'self',once:'round',text:"Once per round, Talonflame may change its Speed Phase by 1 (up or down). If this ability is used to move to Phase 1, it gains +2 ATK for this round.",
      effects:[{shift:{max:1,dir:'any'},required:true},{buff:{atk:2},if:{selfPhase:0}}]},
    {name:'Blazing Dive',cost:3,range:1,text:"Deal 4 damage to target Mech within your current Speed Phase range. If the target has lower AP than your ATK, it becomes 'Burned' (cannot attack next round).",
      effects:[{damage:4},{status:'burned',rounds:1,if:{targetAPBelowAtk:true}}]}
  ]},
  'asset-decidueye':{verified:{date:V,rulings:['R-005','R-010','R-034']},
    passives:[{atkBonus:(g,u)=>g.units.filter(x=>x.owner!==u.owner&&x.attacked).length}],
    abilities:[
    {name:'Shadow Archer',passive:true,cost:0,text:"Passive: This Mech gains +1 ATK for each enemy Mech that has attacked already until the end of the round. While the Mech is in the Frontline (Phase 1), it cannot be targeted by attacks from Mechs that are in a faster Speed Phase (Phase 0 and lower)."},
    {name:'Long Range Shot',cost:2,range:3,text:"Active: Choose 1 enemy Mech within 3 Speed Phases and deal 2 ATK damage. This attack ignores enemy Armor.",
      effects:[{damage:2,ignoreAP:true}]}
  ]},
  'asset-lugia':{verified:{date:V,rulings:['R-031']},abilities:[
    {name:'Aero Blast',cost:3,range:1,text:"Spend 3 EP. Deal ATK +2 damage. This attack ignores all Armor Points and hits Heart Points directly. If this mech is in Speed Phase 1, it may attack an additional time this round.",
      effects:[{damage:{atk:2},direct:true},{extraAttack:1,to:'self',if:{selfPhase:0}}]},
    {name:'Tidal Shielding',cost:2,target:'self',text:"Spend 2 EP. Instantly restore up to 4 Armor Points. If Armor is full, apply this to Heart Points instead. While this shield is active, the mech is immune to status effects.",
      effects:[{restoreAP:4,overflow:'heal'},{tag:'statusImmune'}]}
  ]},
  'asset-greninja':{verified:{date:V,rulings:['R-003','R-007','R-010']},
    passives:[{anyRange:true,hides:(g,t,att)=>att.owner!==t.owner&&!t.attacked&&t.revealed!==g.round}],
    abilities:[
    {name:"'Hidden Senses'",passive:true,cost:0,text:"(Continuous) Greninja can target mechs in any Speed Phase. Greninja cannot be targeted by Mechs that have not attacked it during the current turn."},
    {name:"'Compressed Water Shuriken'",cost:2,range:1,text:"Deal ATK +2 damage to a target Mech in your range. If the target has 0 Armor Points, deal 2 additional damage directly to Heart Points.",
      effects:[{damage:{atk:2}},{damage:2,direct:true,if:{targetAP:{max:0}}}]}
  ]},
  'asset-heracross':{verified:{date:V,rulings:['R-032']},
    passives:[{on:'endRound',if:(g,u)=>!!u.tags?.includes('overcharge'),effects:[{damage:1,direct:true,to:'self'}]}],
    abilities:[
    {name:'Overcharge Thrust',cost:2,target:'self',text:"Spend 2 EP. Add +2 ATK and +1 SPEED for this round. Take 1 Heart Point damage at the end of the round.",
      effects:[{buff:{atk:2}},{shift:{max:1,dir:'accel'}},{tag:'overcharge'}]},
    {name:'Scarab Shield Breaker',cost:3,range:1,text:"Spend 3 EP. Deal ATK damage equal to this mech's current Heart Point value. After damage is dealt, reduce this mech's Heart Point value by 1.",
      effects:[{damage:{hp:true}},{damage:1,direct:true,to:'self'}]}
  ]},
  'asset-zangoose':{verified:{date:V,rulings:['R-033']},abilities:[
    {name:'Feral Claw Rage',cost:3,target:'self',text:"Pay 3 EP. This Mech can target any enemy Mech, regardless of Speed Phase positioning, for this round. Gain +1 ATK for this round. If this Mech has 3 or fewer HP, gain +3 ATK instead.",
      effects:[{buff:{atk:1},if:{selfHP:{min:4}}},{buff:{atk:3},if:{selfHP:{max:3}}},{tag:'anyRange'}]},
    {name:'Rivalry Surge',cost:4,range:1,once:'round',text:"(Once per round) Pay 4 EP. Target an enemy Mech. This Mech deals additional damage equal to the total combined SP of all friendly BEAST Class Mechs currently in play. Reduce SP on this Mech by 2.",
      effects:[{damage:{atk:0,sp:'Beast'}},{stat:{sp:-2},to:'self'}]}
  ]},
  'asset-articuno':{verified:{date:V,rulings:['R-001','R-002','R-035']},abilities:[
    {name:'Absolute Zero Flurry',cost:1,range:0,count:{max:2},text:"Spend 1 EP to freeze up to 2 target mechs in the same speed phase as Articuno for 1 round. While frozen, targeted mechs cannot attack, and their Armor Points are reduced to 0 for that round.",
      effects:[{status:'frozen',rounds:1},{status:'armorless',rounds:1,if:{targetHas:'frozen'}}]},
    {name:'Eternal Ice Blizzard',cost:4,range:0,count:{max:2},text:"Spend 3 EP to create a massive blizzard. Choose up to 2 target mechs in your current Speed Phase. Deal 5 damage to each. Affected mechs have their Speed Phase reduced by 1 for 3 rounds.",
      effects:[{damage:5},{shift:{max:1,dir:'decel'}},{status:'slowed',rounds:3}]}
  ]},
  'asset-beedrill':{verified:{date:V,rulings:['R-036']},abilities:[
    {name:'Twin-Stinger Barrage',cost:2,range:1,text:"Deals 2 hits of ATK damage. For each hit, the target Mech gains 1 Toxin Token. If the target has 3 or more Toxin Tokens, this ability deals an additional 3 damage!",
      effects:[{damage:{atk:0}},{status:'toxin',rounds:3},{damage:{atk:0}},{status:'toxin',rounds:3},{damage:3,if:{targetToxin:{min:3}}}]},
    {name:'Toxic Rear-Barb Strike',cost:3,range:1,minRange:1,text:"Target 1 Mech in a Speed Phase adjacent to this Mech. Deals double ATK damage and applies 3 Toxin Tokens. Remove this Mech from the Battlefield and redeploy it during your next turn's Setup Phase.",
      effects:[{damage:{atk:0,mul:2}},{status:'toxin',rounds:3,stacks:3},{recall:true,to:'self'}]}
  ]},
  'asset-drapion':{verified:{date:V,rulings:['R-037']},abilities:[
    {name:'Poisoned Strike',cost:3,range:1,text:"Deals damage to the target and applies a Toxic effect. The target loses 1 Armor and 1 Heart Point at the start of its next 2 turns (cannot reduce below 1).",
      effects:[{damage:{atk:0}},{status:'toxic',rounds:2}]},
    {name:'Ambush from the Abyss',cost:2,range:2,pick:(g,u,t)=>t.phase>u.phase,text:"If this mech is in a lower Speed Phase than the target, it can move 1 Speed Phase and immediately make an attack. If the attack defeats the target, gain 1 Scrap Point.",
      effects:[{shift:{max:1,dir:'toward'},to:'self',if:{beyond:1}},{damage:{atk:0},if:{within:1}},{scrap:1,to:'self',if:'killed'}]}
  ]},
  'asset-glaceon':{verified:{date:V,rulings:['R-038']},
    passives:[{on:'beforeDamage',if:(g,u,c)=>c.target.uid===u.uid&&c.amount>0&&u.epNow>0,effects:[{reduceIncoming:{max:2}}]},{immuneAll:u=>u.epNow>0}],
    abilities:[
    {name:'Sub-Zero Precision Lance',cost:3,range:1,text:"Activate: Deals 4 direct damage to an opposing Mech. Target is then Frozen for 1 turn.",
      effects:[{damage:4,direct:true},{status:'frozen',rounds:1}]},
    {name:'Frost-Guard Barrier',passive:true,reactive:true,cost:2,text:"Activate: When this Mech takes damage, you may spend up to 2 Energy Points to reduce the incoming damage by 1 per point spent (max reduction 2). This unit is immune to all status conditions while the Barrier is active."}
  ]},
  'asset-milotic':{verified:{date:V,rulings:['R-039']},abilities:[
    {name:'Hypnotic Majesty',cost:3,range:1,text:"(3 EP) Choose an opposing Mech within Targetable Range. That Mech must skip its next Attack Phase and reduce its SP to 0 for 2 turns. If it already has 0 SP, it takes 1 point of Armor damage.",
      effects:[{status:'dazed',rounds:1},{status:'drained',rounds:2},{stat:{apNow:-1},if:{targetSP:{max:0}}}]},
    {name:'Chrono-Cleanse',cost:2,range:1,side:'ally',count:'all',text:"(2 EP) Cleanse all negative state modifiers and effect tokens from this Mech and all friendly Mechs within Targetable Range. This Mech's next ability cost is reduced by 1 EP. This action cannot be prevented.",
      effects:[{cleanse:true},{costMod:-1,to:'self'}]}
  ]},
  'asset-noivern':{verified:{date:V,rulings:[]},abilities:[
    {name:'Sonic Wave',cost:3,range:2,text:"This Mech can target enemy Mechs within 2 Speed Phases of its current phase. Deal 3 ATK damage and, if the target is in the same Speed Phase, it cannot attack next round.",
      effects:[{damage:3},{status:'dazed',rounds:1,if:{within:0}}]},
    {name:'Sky Roost',cost:2,target:'self',once:'round',text:"Once per round, you may move this Mech to a different Speed Phase. If you do, heal 2 HP and gain +2 ATK until the end of the round.",
      effects:[{shift:{max:4,dir:'any'},required:true},{heal:2},{buff:{atk:2}}]}
  ]},
  'asset-umbreon':{verified:{date:V,rulings:['R-010','R-040']},
    passives:[{apBonus:(g,u)=>g.units.filter(x=>x.owner!==u.owner&&Math.abs(x.phase-u.phase)<=1).length,
      hides:(g,t,att)=>att.owner!==t.owner&&att.phase>t.phase&&Phase.effectiveAP(t)+g.units.filter(x=>x.owner!==t.owner&&Math.abs(x.phase-t.phase)<=1).length>=3}],
    abilities:[
    {name:'Moonlit Guard',passive:true,cost:0,text:"Passive: This Mech gains +1 AP for each enemy Mech within 1 Speed Phase. While this Mech has 3 or more AP, it cannot be targeted by abilities or attacks from Mechs with a higher Speed Phase."},
    {name:'Shadow Bind',cost:2,range:1,text:"Active: Targets 1 enemy Mech within 1 Speed Phase. That Mech cannot move or use abilities until the end of this round. Costs 2 EP.",
      effects:[{status:'bound',rounds:1}]}
  ]},
  'asset-salazzle':{verified:{date:V,rulings:['R-011','R-041']},abilities:[
    {name:'Pheromone Mist',cost:3,range:1,text:"Releases a gas that creates an irresistible illusion. Target enemy must attack one of its own allies if able, and is Beguiled (cannot target Salazzle, \u22122 ATK) for 1 round.",
      effects:[{status:'beguiled',rounds:1,by:true,forceAlly:true}]},
    {name:'Corrosive Harem',cost:2,range:'any',count:'all',text:"Surrounds Salazzle with a cloud of highly corrosive, sweet-smelling toxins. This must forces [sic] nearby enemies to be Beguiled, and can inflict Corrosion (constant damage) on all enemy mechs, regardless of armor.",
      effects:[{status:'beguiled',rounds:1,by:true,if:{within:1}},{status:'corrosion',rounds:2}]}
  ]},
  'asset-sylveon':{verified:{date:V,rulings:['R-013']},abilities:[
    {name:'Tranquil Aura',cost:2,range:1,count:'all',once:'round',text:"Once per round, this mech can emit a soothing wave. Reduce the ATK of all enemy Mech within Phase range by 3 until the end of the turn. This ability cannot be countered.",
      effects:[{buff:{atk:-3}}]},
    {name:'Piercing Fairy Strike',cost:3,range:1,pick:(g,u,t)=>t.class==='Draconic',text:"Deals direct damage to Draconic Mechs. Sylveon's Speed Phase decrease by 1 and Armor Points decrease by 3.",
      effects:[{damage:{atk:0},direct:true},{shift:{max:1,dir:'decel'},to:'self'},{stat:{apNow:-3},to:'self'}]}
  ]},
  'asset-goodra':{verified:{date:V,rulings:['R-006','R-042']},
    passives:[{on:'afterDamage',to:'victim',if:(g,u,c)=>c.amount>0&&!c.coatUsed&&c.target.owner===u.owner&&c.target.hpNow>0&&Math.abs(c.target.phase-u.phase)<=1&&u.epNow>=2&&!c.target.coat,effects:[{stat:{epNow:-2},to:'self'},{coat:2}]}],
    abilities:[
    {name:'Slime Coating',passive:true,reactive:true,cost:2,text:"When Goodra or an adjacent friendly Mech takes damage, you may pay 2 Energy Points. For the next two attacks, reduce all damage taken by 1, and the attacker receives 1 stack of the Corrosion status effect."},
    {name:'Toxic Deluge',cost:3,target:'self',once:'round',text:"Once per round, you may pay 3 Energy Points to place a Toxic Zone token in an adjacent square. Any Mech entering or ending its turn in a square with this taken takes 2 ATK damage (ignores Armor).",
      effects:[{hazard:{dmg:2,rounds:2,name:'Toxic Zone'}}]}
  ]},
  'asset-absol':{verified:{date:V,rulings:['R-010','R-043']},
    passives:[{on:'beforeDamage',oncePer:'turn',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>Phase.effectiveAP(u),effects:[{shift:{max:1,dir:'accel'}},{nullifyOutOfReach:true}]}],
    abilities:[
    {name:'Precognitive Shield',passive:true,cost:0,text:"Passive: Absol can never be surprised by a higher-Phase attack. Once per turn, if an attack of any kind would reduce Absol's HP, this Mech immediately shifts down one Speed Phase (to a minimum of Phase 1) before damage is calculated, potentially nullifying the attack based on its original Targeting Range."},
    {name:'Unavoidable Disaster',cost:4,range:'any',noConsecutive:true,text:"Active: Target 1 enemy Mech on the battlefield, regardless of Speed Phase. Deal 4 damage to that target's HP directly, ignoring Armor. If this Mech is at Phase 1, it may attack an additional time this round, targeting any Mech within 1 Speed Phase of itself (even if already attacked by another Mech). This additional attack deals its standard ATK damage. This ability cannot be used in consecutive rounds.",
      effects:[{damage:4,direct:true},{extraAttack:1,to:'self',if:{selfPhase:0}}]}
  ]},
  'asset-dragonite':{verified:{date:V,rulings:['R-005','R-044']},
    passives:[{on:'beforeDamage',if:(g,u,c)=>c.target.uid!==u.uid&&c.target.owner===u.owner&&Math.abs(c.target.phase-u.phase)<=1&&c.source.owner!==u.owner&&u.epNow>=2&&c.amount>0,effects:[{redirect:true},{stat:{epNow:-2}},{scrap:2}]}],
    abilities:[
    {name:'Oceanic Rescue Beacon',passive:true,reactive:true,cost:2,text:"When a friendly or enemy Mech within your Speed Phase is attacked, you may choose to take the damage for that Mech instead, using your Armor Points. Gain 2 Scrap Points if successful."},
    {name:'Draconic Acceleration',cost:3,target:'self',once:'round',text:"Once per round, you may pay 3 Energy Points to change this Mech's Speed Phase to any other Phase (0 to 5) for the remainder of the round.",
      effects:[{shift:{max:4,dir:'any'},required:true}]}
  ]},
  'asset-gardevoir':{verified:{date:V,rulings:['R-045']},abilities:[
    {name:'Black Hole Creation',cost:2,range:'any',text:"Spend 2 EP to pull any target enemy Mech into Gardevoir's current Speed Phase and deal 2 ATK damage, bypassing AP.",
      effects:[{pull:true},{damage:2,ignoreAP:true}]},
    {name:'Guardian Presence',cost:3,range:0,side:'ally',count:'all',text:"Until the end of the round, this Mech and all allied Mechs within the same Speed Phase gain +2 AP and cannot be lowered below 1 HP by enemy abilities.",
      effects:[{tempAP:2},{tag:'guardian'}]}
  ]},
  'asset-jolteon':{verified:{date:V,rulings:['R-010','R-046']},
    passives:[{noForcedDecel:true},{on:'afterDamage',to:'attacker',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0,effects:[{stat:{apNow:-1}}]}],
    abilities:[
    {name:'Conductive Fur',passive:true,cost:0,text:"Passive: This Mech is immune to forced Deceleration. When this Mech is targeted by a direct attack, deal 1 AP damage back to the attacker as recoiling electricity."},
    {name:'Volt-Charge Dash',cost:2,target:'self',text:"Pay 2 EP: Accelerate this Mech by 1 Phase. This Mech may target units within 2 Speed Phases for this round only.",
      effects:[{shift:{max:1,dir:'accel'}},{tag:'range2'}]}
  ]},
  'asset-manectric':{verified:{date:V,rulings:['R-047']},
    passives:[{on:'beforeDamage',oncePer:'round',to:'attacker',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0&&u.epNow>=4&&Phase.effectiveAP(u)>0,effects:[{negateAP:true,to:'self'},{stat:{epNow:-4},to:'self'},{damage:3}]}],
    abilities:[
    {name:'Static Discharge',passive:true,reactive:true,cost:4,text:"If this Mech would take Armor Point damage, you may instead pay 4 EP to deal 3 ATK damage to the attacking Mech. This effect triggers only once per round."},
    {name:'Thunderbolt Surge',cost:3,range:1,text:"Pay 3 Energy Points to choose an enemy Mech in targeting range. This attack ignores up to 4 Armor Points and deals 7 ATK. If this Mech has not moved this round, its Speed Phase is shifted to Phase 1 until the end of the next round.",
      effects:[{damage:7,ignoreAP:4},{shift:{max:4,dir:'accel',exact:0},to:'self',if:{notMoved:true}}]}
  ]},
  'asset-pikachu':{verified:{date:V,rulings:['R-004','R-048']},
    passives:[{on:'afterDamage',oncePer:'turn',to:'attacker',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0&&u.epNow>=2,effects:[{stat:{epNow:-2},to:'self'},{damage:2,direct:true}]}],
    abilities:[
    {name:'Static Discharge (Counter)',passive:true,reactive:true,cost:2,text:"COUNTER: If this mech is attacked, deal 2 direct damage to the attacker. This effect triggers after damage is resolved. Can trigger or [sic] once per turn."},
    {name:'Overcharge Storm (Action)',cost:4,target:'self',text:"Select target Zone. For the next round, all non-Lightning Class Mechs entering or starting their turn in that Zone take 1 dimage [sic: damage]. This mech's SpPh increases by 1 for the round.",
      effects:[{hazard:{dmg:1,rounds:2,any:true,when:'start',exceptClass:'Lightning',name:'Overcharge Storm'}},{shift:{max:1,dir:'accel'}}]}
  ]},
  'asset-typhlosion':{verified:{date:V,rulings:['R-015','R-016','R-049']},
    passives:[{on:'afterDamage',oncePer:'turn',to:'attacker',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0&&u.epNow>=3,effects:[{stat:{epNow:-3},to:'self'},{damage:4,direct:true}]}],
    abilities:[
    {name:'Rage Peak',passive:true,reactive:true,cost:3,text:"When this mech takes damage, the attacker takes 2 direct HP, double this effect. This ability can trigger once per turn."},
    {name:'Cinderblast Explosion',cost:6,range:1,text:"A devastating, wide-area attack. Deals damage equal to ATK + 4 (total 13 damage) to one target. After use, this mech's SpPh becomes Phase 5 and it cannot attack for one turn.",
      effects:[{damage:{atk:4}},{shift:{max:4,dir:'decel',exact:4},to:'self'},{status:'dazed',rounds:2,to:'self'}]}
  ]},
  'asset-tyranitar':{verified:{date:V,rulings:['R-050']},
    passives:[{on:'beforeDamage',oncePer:'round',to:'attacker',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0&&u.epNow>=3&&Phase.effectiveAP(u)>0&&c.source.phase+1<=3,effects:[{negateAP:true,to:'self'},{stat:{epNow:-3},to:'self'}]}],
    abilities:[
    {name:'Mountain Smash (Attack)',cost:2,range:'any',pick:(g,u,t)=>t.phase>=3,text:"Declare an Attack. If this attack hits, deal an additional [4] unpreventable damage. If the target mech has fewer than [4] HP remaining, destroy it immediately and gain [2] SP. Can only target enemies within Speed Phase [4] and [5].",
      effects:[{damage:{atk:0}},{damage:4,direct:true,unpreventable:true},{execute:{below:4,scrap:2}}]},
    {name:'Unyielding Ramrock Armor (Defensive)',passive:true,reactive:true,cost:3,text:"Activate when attacked. Prevent all AP damage from one attack. This ability can be used once per Round. If the attacking mech has a Speed Phase higher than [3], this ability cannot be used."}
  ]},
  'asset-lycanroc':{verified:{date:V,rulings:['R-051']},
    passives:[{on:'beforeDamage',oncePer:'round',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>1&&u.epNow>=2,effects:[{reduceBy:{n:1,min:1}},{stat:{apNow:1,epNow:-2}},{extraAttack:1}]}],
    abilities:[
    {name:'Midnight Pounce',cost:3,range:2,pick:(g,u)=>u.phase<=1,text:"If this Mech is in Speed Phase 1 or 2, it can target any enemy Mech within 2 Speed Phases (instead of 1). After the attack, this Mech gains +4 ATK.",
      effects:[{damage:{atk:0}},{buff:{atk:4},to:'self'}]},
    {name:'Steadfast Hunter',passive:true,reactive:true,cost:2,text:"When this Mech takes damage, you may reduce the damage by 1 (minimum 1). If you do, this Mech gains +1 AP and can make 1 additional attack this round (once per round)."}
  ]},
  'asset-torterra':{verified:{date:V,rulings:['R-052']},abilities:[
    {name:'Forest Guard',cost:2,target:'self',text:"Gain 4 Armor Points. If you have 2 or more Scrap Points, also gain 2 Heart Points.",
      effects:[{stat:{apNow:4}},{heal:2,if:{ownerScrap:{min:2}}}]},
    {name:'Herd Migration',cost:3,range:'any',side:'ally',count:{max:2},pick:(g,u,t)=>t.class==='Plant'&&t.uid!==u.uid,text:"Move up to 2 other friendly Plant Mechs up to 1 Speed Phase. Gain 1 Scrap Point for each Mech moved.",
      effects:[{shift:{max:1,dir:'any'}},{scrap:1,to:'self',if:{moved:true}}]}
  ]},
  'asset-blastoise':{verified:{date:V,rulings:['R-012','R-053']},
    passives:[{atkBonus:(g,u)=>u.shell&&Phase.effectiveAP(u)>0?1:0},{on:'afterDamage',to:'foe',if:(g,u,c)=>c.target.uid===u.uid&&!!u.shell&&Phase.effectiveAP(u)<=0,effects:[{flag:'shell',off:true,to:'self'},{damage:2,direct:true,unpreventable:true}]}],
    abilities:[
    {name:"Hydro-Sonic Pressurized Barrage & Drench Protocol",cost:7,range:1,text:"(Action) Deal 4 ATK damage to a primary target, and 2 ATK damage to each enemy in its flanking speed phases. The primary target is afflicted with the DRENCHED status condition. Overdrive: Can repeat the primary target damage for +2 EP.",overdrive:{cost:2,effects:[{damage:4}]},
      effects:[{damage:4},{damage:2,flank:true},{status:'drenched',rounds:2,primary:true},{halveEP:true,primary:true,if:{targetHas:'drenched'}},{shift:{max:1,dir:'decel'},primary:true,if:{targetHas:'drenched'}}]},
    {name:"Aqua-Shell Fortress & Cannon Synergy",cost:6,target:'self',text:"(Action) This Mech gains +4 AP and draws a support card. While this Mech has AP, all attacks it makes deal +1 damage. If this Mech loses all AP, remove this effect and it deals 2 unblockable damage to one enemy within Range.",
      effects:[{stat:{apNow:4}},{draw:1},{flag:'shell'}]}
  ]},
  'asset-deoxys':{verified:{date:V,rulings:['R-054']},
    passives:[{on:'endRound',if:(g,u)=>!!u.tags?.includes('dna'),effects:[{stat:{apNow:-3}},{damage:3,direct:true}]}],
    abilities:[
    {name:'DNA Overcharge',cost:5,target:'self',text:"Consume 5 EP to gain DNA OVERCHARGE for this round. While DNA OVERCHARGE is active, add +2 ATK, and all damage from this mech to enemy Armor and HP is doubled. At the end of the round, take 3 AP and 3 HP damage as the DNA destabilizes.",effects:[{buff:{atk:2}},{tag:'dna'}]},
    {name:'Quantum Reconstruction',cost:5,target:'self',require:(g,u)=>u.form?'Already reconstructed.':'',text:"Choose and immediately gain one of the following forms. Defense Form: +4 HP +4 AP \u22122 ATK \u22122 SpPh. Attack Form: +5 ATK +1 EP \u22121 HP \u22121 AP \u22123 SP. Speed Form: +2 SpPh (+2 ATK) \u22122 HP \u22122 AP.",
      forms:{defense:{label:'Defense Form: +4 HP, +4 AP, −2 ATK, −2 SpPh',delta:{hp:4,ap:4,atk:-2,speed:-2}},attack:{label:'Attack Form: +5 ATK, +1 EP, −1 HP, −1 AP, −3 SP',delta:{atk:5,ep:1,hp:-1,ap:-1,sp:-3}},speed:{label:'Speed Form: +2 SpPh, +2 ATK, −2 HP, −2 AP',delta:{speed:2,atk:2,hp:-2,ap:-2}}},
      effects:[{form:true}]}
  ]},
  'asset-empoleon':{verified:{date:V,rulings:['R-014','R-055']},abilities:[
    {name:'Aqua Accel Slice',cost:2,range:1,pick:(g,u,t)=>t.phase===u.phase-1,text:"(Action) Spend 2 EP. Accelerate Empoleon by 1 Speed Phase. Deal 3 ATK damage to an enemy unit in your new Speed Phase.",
      effects:[{shift:{max:1,dir:'accel'},to:'self',required:true},{damage:3,if:{within:0}}]},
    {name:'Steel Surge Emblem',cost:3,range:'any',pick:(g,u,t)=>t.phase<=u.phase+1,text:"(Action) Spend 3 EP. Restore 2 AP to Empoleon and deal 3 ATK damage to an enemy unit in an adjacent or lower Speed Phase.",
      effects:[{restoreAP:2,to:'self'},{damage:3}]}
  ]},
  'asset-hitmonchan':{verified:{date:V,rulings:['R-056']},
    passives:[{on:'afterDamage',oncePer:'round',if:(g,u,c)=>c.source.uid===u.uid&&c.amount>0&&u.epNow>=3&&u.apNow<u.ap&&!!(c.spec?.std||c.spec?.ability),effects:[{stat:{epNow:-3}},{restoreAP:2}]}],
    abilities:[
    {name:'Pulse Punch Blitz',cost:2,range:1,count:{max:2},asAttack:true,once:'round',text:"Once per round, when this Mech performs an Attack, it can target an additional enemy Mech within targeting range. Both targets receive damage from the attack.",
      effects:[{damage:{atk:0}},{attackAction:true,to:'self'}]},
    {name:'Undispleted Fist',passive:true,reactive:true,cost:3,text:"Once per round, after making a successful Attack, you may immediately restore 2 of this Mech's Armor Points."}
  ]},
  'asset-hitmonlee':{verified:{date:V,rulings:['R-056']},
    passives:[{on:'afterDamage',oncePer:'round',if:(g,u,c)=>c.source.uid===u.uid&&!!c.spec?.std&&c.amount>0&&u.epNow>=3&&[u.phase-1,u.phase+1].some(p=>p>=0&&p<=4&&!g.units.some(x=>x.owner===u.owner&&x.uid!==u.uid&&x.phase===p)),effects:[{stat:{epNow:-3}},{shift:{max:1,dir:'any'}},{extraAttack:1}]}],
    abilities:[
    {name:'Hyper Kick',passive:true,reactive:true,cost:3,text:"Once per round, after making a successful attack, you may move this Mech to adjacent Speed Phase without using a Speed modification action. If you do, it may perform an additional attack against a different target in its new Speed Phase."},
    {name:'Stretch Strike',cost:2,range:2,asAttack:true,once:'round',text:"Once per round, when this Mech performs an Attack, you may increase its Attack Points (ATK) by 1. For this attack only, you may target an enemy Mech that is one Speed Phase further away than your normal targeting range.",
      effects:[{damage:{atk:1}},{attackAction:true,to:'self'}]}
  ]},
  'asset-ho-oh':{verified:{date:V,rulings:['R-008','R-057']},
    passives:[{auraImmune:(ho,ally)=>ally.class==='Aerial'},{on:'startTurn',if:(g,u,c)=>c.owner===u.owner&&u.hpNow<u.hp,effects:[{heal:1}]}],
    abilities:[
    {name:'Regenerative Plumage',passive:true,cost:0,text:"This Mech restores 1 Heart Point at the start of each of your turns. As long as this Mech remains on the field, all other allied AERIAL-class Mechs are unaffected by negative status effects."},
    {name:'Rainbow Wing Overdrive',cost:3,range:'any',side:'ally',count:'all',order:'phase',text:"All allied Mechs gain +1 ATK and +1 SpPh this round. If any allied Mech (including Ho-Oh) is destroyed, it is not placed in the Scrap Pile and instead has its HP set to 1. Limit one resurrection per Mech.",
      effects:[{buff:{atk:1}},{shift:{max:1,dir:'accel'}},{tag:'rainbow'}]}
  ]},
  'asset-infernape':{verified:{date:V,rulings:['R-009','R-010','R-058']},
    passives:[{atkBonus:(g,u)=>u.hpNow<=3?3:0,costDelta:u=>u.hpNow<=3?-1:0}],
    abilities:[
    {name:'Fist Flame Barrage',cost:3,range:1,count:'all',asAttack:true,text:"Pay 3 Energy Points to change this Mech's next attack to target all enemy Mechs within its Targeting Range (current Speed Phase, plus one stage above and below). Each targeted Mech takes this Mech's base ATK -2. This damage ignores AP.",
      effects:[{damage:{baseAtk:-2},ignoreAP:true},{attackAction:true,to:'self'}]},
    {name:'Blaze of Glory (Rage)',passive:true,cost:0,text:"If this Mech has 3 or less HP, its base ATK is permanently increased by +3, and all abilities require 1 less EP to activate. This bonus is removed if HP goes above 3."}
  ]},
  'asset-leafeon':{verified:{date:V,rulings:['R-004','R-059']},
    passives:[{on:'startTurn',if:(g,u,c)=>c.owner===u.owner&&u.epNow>=4&&u.hpNow<9,effects:[{stat:{epNow:-4}},{heal:2,cap:9}]}],
    abilities:[
    {name:'Solar Regeneration',passive:true,reactive:true,cost:4,text:"While in sunny conditions, you may pay 4 Energy Points at the start of your turn. If paid, heal 2 Heart Points. This ability can heal above maximum HP (up to 9 total HP)."},
    {name:'Eco-Blade Amplifier',cost:2,target:'self',text:"Pay 2 Energy Points. For the remainder of this round, this Mech's next attack inflicts 1 unblockable damage to the opponent's Heart Points and increases its Attack value by 3 if it has exactly 0 Armor Points.",effects:[{tag:'ecoblade'}]}
  ]},
  'asset-sandslash':{verified:{date:V,rulings:['R-005','R-060']},
    passives:[{hides:(g,t,att)=>att.owner!==t.owner&&!!t.status?.some(s=>s.name==='burrowed')},{on:'startTurn',if:(g,u,c)=>c.owner===u.owner&&u.burrowFrom!=null,effects:[{unburrow:true},{autoAttack:{bonus:2}}]}],
    abilities:[
    {name:'Dig & Spike Trap',cost:3,target:'self',text:"If you have fewer active Mechs than the opponent, you may burrow to change this Mech's Speed Phase to Phase 5. If you do, you cannot be targeted this round. In the next round, return to your original Speed Phase and make a standard attack against an adjacent target that deals +2 ATK.",
      require:(g,u)=>g.units.filter(x=>x.owner===u.owner).length>=g.units.filter(x=>x.owner!==u.owner).length?'You need fewer active Mechs than your opponent.':(u.phase===4||g.units.some(x=>x.owner===u.owner&&x.uid!==u.uid&&x.phase===4)?'Phase 5 is not free.':''),
      effects:[{burrow:true}]},
    {name:'Crushing Claw & Rapid Spin',cost:5,range:1,text:"Spend 5 Energy Points to make a devastating sweeping claw attack against one target, dealing full damage plus 3. If the target's Armor is destroyed, you may immediately make another standard attack on an additional target in the same Speed Phase.",
      effects:[{damage:{atk:3}},{chainAttack:true,if:{targetAPBroken:true}}]}
  ]},
  'asset-skarmory':{verified:{date:V,rulings:['R-012','R-061']},abilities:[
    {name:'Steel Wing',cost:2,range:1,pick:(g,u,t)=>t.phase<u.phase,asAttack:true,once:'round',text:"When attacking an enemy with a lower Speed Phase, this Mech may add +2 ATK for that attack. If the attack reduces Armor to 0, it inflicts 1 damage directly to Heart Points. This ability can be used once per turn.",
      effects:[{damage:{atk:2}},{damage:1,direct:true,if:{targetAPBroken:true}},{attackAction:true,to:'self'}]},
    {name:'Spikes Sweep',cost:4,range:2,count:{max:2},text:"This Mech may move to an adjacent Speed Phase (higher or lower) and deal 3 damage to two different enemy Mechs in that Phase. For every Mech within that Speed Phase, it takes 1 point of Armor damage from the spikes.",
      effects:[{shift:{max:1,dir:'any'},to:'self',required:true,first:true},{damage:3,if:{within:1}},{stat:{apNow:-1},if:{within:1}}]}
  ]}
};

// Drones and armor. Drone passives run as extra passives of the host Mech, drone abilities appear as extra ability slots (3 and 4).
const oppOf=(g,u)=>g.players[typeof u.owner==='number'?1-u.owner:u.owner==='player'?'ai':'player'];
const std=c=>!!(c.spec&&(c.spec.std||c.spec.ability));
// "When the host attacks": its standard attack or ability, whether or not damage got through.
const hostHit=(u,c)=>c.source.uid===u.uid&&std(c);
const items={
  aipom:{kind:'support',name:'Aipom Support Drone',cost:4,class:'Beast',verified:{date:V,rulings:['R-017','R-062']},
    passives:[{on:'onAttach',if:(g,u,c)=>c.unit.uid===u.uid,effects:[{salvage:true}]}],
    abilities:[{name:'Tight-Grip Salvage',passive:true,drone:true,cost:0,text:"When deploying this card, attach up to two Equipment cards from your discard pile to this card's host Mech without paying their cost."},{name:'Tail-Hand Repair',passive:true,drone:true,partial:true,cost:0,text:"Once per round, when the host Mech attacks, choose an attached Equipment card. That Equipment's effect may be activated an additional time this turn."}]},
  glalie:{kind:'support',name:'Glalie Support Drone',cost:3,class:'Arctic',verified:{date:V,rulings:['R-018','R-063']},
    passives:[{on:'onAttach',if:(g,u,c)=>c.unit.uid===u.uid,effects:[{stat:{apNow:2}},{stat:{apNow:1},if:{selfArmor:true}}]},
      {on:'startTurn',if:(g,u,c)=>c.owner===u.owner,effects:[{stat:{epNow:1}}]},
      {on:'beforeDamage',oncePer:'round',if:(g,u,c)=>c.target.uid===u.uid&&c.amount>0,effects:[{reduceBy:{n:1,min:0}}]}],
    abilities:[{name:'Ice Shield',passive:true,drone:true,cost:0,text:"When this Support Drone is deployed, the host Mech gains +2 AP. While the host Mech has Armor, it gains an additional +1 AP."},{name:'Frost Bond',passive:true,drone:true,cost:0,text:"While this Support Drone is attached to its host Mech, the host Mech gains +1 EP at the start of each of your turns. If the host Mech would be damaged, this Support Drone can absorb the first 1 damage (prevent 1 point of damage)."}]},
  celebi:{kind:'support',name:'Celebi Support Mini Mech',cost:3,class:'Plant',returns:true,verified:{date:V,rulings:['R-019','R-064']},
    passives:[{on:'onAttach',if:(g,u,c)=>c.unit.uid===u.uid&&!!c.free,effects:[{heal:2}]}],
    abilities:[{name:'Timewarp Heal',passive:true,drone:true,cost:0,text:"Once per round, when this Mini Mech is removed from the field (by any effect), you may return it to the field at the end of the turn with +2 HP. (This does not count as a normal deployment.)"},
      {name:"Nature's Restoration",drone:true,oncePerGame:true,cost:0,range:2,side:'ally',text:"Once per game, you may target 1 Mech (ally or yourself) within 2 spaces. Remove up to 2 damage counters and heal 2 HP. If the target is a Plant Mech, also remove 1 negative status effect.",effects:[{heal:2},{cleanseOne:true,if:{targetClass:'Plant'}}]}]},
  diglett:{kind:'support',name:'Diglett Support Drone',cost:4,class:'Earth',verified:{date:V,rulings:['R-020','R-065']},
    passives:[{on:'afterDamage',oncePer:'round',if:(g,u,c)=>hostHit(u,c)&&u.class==='Earth'&&u.apNow<10,effects:[{stat:{apNow:1}}]},
      {hides:(g,t,att,stdAttack)=>!!stdAttack&&att.owner!==t.owner&&!!t.tags?.includes('underground')}],
    abilities:[{name:'Areal Terrain Adjust',passive:true,drone:true,cost:0,text:"Once per round, when the host Mech attacks, you may adjust the host's battlefield terrain to increase its Armor Points (AP) by 1 (max 10), or increase the target's damage taken by 1 Point. This must be a 'Class: Earth' host Mech."},
      {name:'Seismic Burrow',drone:true,oncePerGame:true,cost:0,target:'self',text:"Once per game, during the Resolution Phase, you may decrease the host Mech's Speed Phase by 1 stage. While underground (indicated by this ability's use), the host Mech is untargetable by standard attacks until the next Economy Step.",effects:[{shift:{max:1,dir:'accel'}},{tag:'underground'}]}]},
  falinks:{kind:'support',name:'Falinks Support Drone',cost:2,class:'Combat',verified:{date:V,rulings:['R-021']},
    passives:[{on:'startTurn',if:(g,u,c)=>c.owner===u.owner,effects:[{tempAP:1}]},{atkBonus:(g,u)=>u.hpNow>=u.hp?1:0}],
    abilities:[{name:'Phalanx Formation',passive:true,drone:true,cost:0,text:"Once per turn, when this Support Drone is attached to your Mech, you may give that Mech +1 AP and +1 DEF until the end of the turn."},{name:'United Assault',passive:true,drone:true,cost:0,text:"When your host Mech attacks, if it is at full HP, this Support Drone allows the host to deal +1 additional damage. (This damage is applied before damage reduction.)"}]},
  flaaffy:{kind:'support',name:'Flaaffy Support Drone',cost:7,class:'Lightning',verified:{date:V,rulings:['R-020','R-066']},
    passives:[{on:'onAttach',if:(g,u,c)=>c.unit.uid===u.uid,effects:[{tempAP:2}]},
      {on:'startTurn',if:(g,u,c)=>c.owner===u.owner&&u.epNow>=1,effects:[{stat:{epNow:-1}},{tag:'overboost'}]},
      {on:'afterDamage',to:'victim',if:(g,u,c)=>hostHit(u,c)&&!!u.tags?.includes('overboost'),effects:[{damage:1,direct:true}]}],
    abilities:[{name:'Thundercloud Shield',passive:true,drone:true,cost:0,text:"Deploy Phase: When this Drone is first deployed, the host Mech gains 2 temporary Armor Points (AP). These AP are removed at the start of the Resolution Phase."},{name:'Overcharge Booster',passive:true,drone:true,cost:0,text:"Economy Step: At the start of this step, the host Mech may spend 1 Energy Point (EP) to have its attacks deal +1 un-avoidable damage this round."}]},
  flapple:{kind:'support',name:'Flapple Support Drone',cost:3,class:'Draconic',verified:{date:V,rulings:['R-022']},
    passives:[{on:'startTurn',if:(g,u,c)=>c.owner===u.owner,effects:[{buff:{atk:1}},{stat:{epNow:1}},{costMod:-1}]}],
    abilities:[{name:'Ripening Aura',passive:true,drone:true,cost:0,text:"Once per turn, when this Support Drone is attached to its host Mech, the host gains +1 ATK and +1 EP until the end of the turn."},{name:'Dragon Fruit Boost',passive:true,drone:true,cost:0,text:"When this Support Drone is attached to its host Mech, the host can use one additional Energy Point (EP) to activate an ability each turn."}]},
  hoothoot:{kind:'support',name:'Hoothoot Support Drone',cost:2,class:'Aerial',verified:{date:V,rulings:['R-020','R-067']},
    passives:[{on:'endRound',if:(g,u)=>!u.attacked,effects:[{stat:{epNow:1}}]},
      {atkBonus:(g,u)=>u.keenUsed===g.round?0:Math.min(2,oppOf(g,u).hand.length)},
      {on:'afterDamage',oncePer:'round',if:(g,u,c)=>hostHit(u,c),effects:[{reveal:2},{setRound:'keenUsed'}]}],
    abilities:[{name:'Chrono-Recalibration',passive:true,drone:true,cost:0,text:"Once per round, during the Resolution Phase, if the host Mech did not attack, it may gain 1 Energy Point (EP)."},{name:'Advanced Keen Eye',passive:true,drone:true,cost:0,text:"Once per round, when the host Mech attacks, you may reveal up to 2 unplayed cards from the target opponent's hand. For each Mech card revealed, the host Mech's ATK is increased by 1 for this attack."}]},
  raboot:{kind:'support',name:'Raboot Support Drone',cost:4,class:'Pyro',verified:{date:V,rulings:['R-068']},
    passives:[{on:'afterDamage',oncePer:'round',if:(g,u,c)=>c.target.uid===u.uid&&c.amount>0,effects:[{tempAP:2}]}],
    abilities:[{name:'Quick Steps',drone:true,once:'round',cost:0,target:'self',text:"Raboot's high-speed movements and battle instincts increase the host Mech's agility, granting +1 Speed Phase and +1 ATK until the end of the round.",effects:[{shift:{max:1,dir:'accel'}},{buff:{atk:1}}]},
      {name:'Team Spirit',passive:true,drone:true,cost:0,text:"Raboot's loyal and determined nature boosts the host Mech's resolve. Once per round, when the host Mech takes damage, it gains +2 AP until the end of the round."}]},
  reuniclus:{kind:'support',name:'Reuniclus Support Drone',cost:7,class:'Cosmic',verified:{date:V,rulings:['R-020','R-069']},
    passives:[{on:'startTurn',if:(g,u,c)=>c.owner===u.owner,effects:[{buff:{atk:1}},{tempAP:1}]},
      {on:'beforeDamage',oncePer:'game',if:(g,u,c)=>c.target.uid===u.uid&&c.amount>0,effects:[{reduceBy:{n:2,min:0}}]}],
    abilities:[{name:'Cosmic Nexus',passive:true,drone:true,cost:0,text:"Once per round, during the Resolution Phase, you may increase the Host Mech's ATK and AP by +1 for the duration of its first attack in the round."},{name:'Harmonious Barrier',passive:true,drone:true,cost:0,text:"Once per game, during the Resolution Phase, when an attack hits the Host Mech, you may reduce the damage to its AP and HP by -2 for that attack."}]},
  spinarak:{kind:'support',name:'Spinarak Support Drone',cost:4,class:'Insect',verified:{date:V,rulings:['R-020','R-024','R-070']},
    passives:[{on:'afterDamage',oncePer:'game',to:'victim',if:(g,u,c)=>hostHit(u,c)&&c.target.hpNow>0,effects:[{status:'entangled',rounds:3,by:true}]},
      {on:'beforeDamage',oncePer:'round',if:(g,u,c)=>c.target.uid===u.uid&&c.source.owner!==u.owner&&c.amount>0&&oppOf(g,u).deck.length>0,effects:[{millNullify:true}]},
      {hides:(g,t,att)=>att.owner!==t.owner&&!!t.tags?.includes('untargetable')}],
    abilities:[{name:'Entangling Restraints',passive:true,drone:true,cost:0,text:"Once per game, during the Combat Phase, when your host Mech attacks, you may attach an 'Entanglement' token to the target opponent's Mech. While Entangled, the opponent's Mech cannot change speed phases and cannot retreat. If the host Mech moves, this token is removed."},{name:'Phasing Arachno-Camo',passive:true,drone:true,cost:0,text:"Once per round, when your host Mech is targeted for an attack, you may force the opponent to discard the top card of their deck. If the discarded card is a Mech card, the attack misses and the host Mech cannot be targeted again this round."}]},
  squirtle:{kind:'support',name:'Squirtle Support Drone',cost:6,class:'Aqua',verified:{date:V,rulings:['R-004','R-071']},
    passives:[{on:'beforeDamage',oncePer:'round',to:'victim',if:(g,u,c)=>c.amount>0&&c.source.owner!==u.owner&&c.target.owner===u.owner&&c.target.class==='Aqua'&&Math.abs(c.target.phase-u.phase)<=1,effects:[{tempAP:2},{stat:{epNow:1},if:{targetFull:true}}]},
      {on:'enteredPhase',oncePer:'round',to:'mover',if:(g,u,c)=>c.unit.owner!==u.owner&&c.unit.phase===u.phase,effects:[{buff:{atk:-1}}]}],
    abilities:[{name:'Hydro-Aura',passive:true,drone:true,cost:0,text:"Once per round, when an allied 'Aqua' class Mech on the same zone is targeted by an attack, you may grant it +2 Armor Points (AP) before damage is calculated. If that allied Mech is at full HP, it also gains 1 temporary Energy Point (EP). (This ability can be used once per turn)."},{name:'Hydrant Stream',passive:true,drone:true,cost:0,text:"Once per round, when an enemy Mech accelerates into the same phase as your host Mech, you may trigger this ability. All enemy Mechs in that phase have their Attack Points (ATK) reduced by -1 for the remainder of the round."}]},
  zubat:{kind:'support',name:'Zubat Support Drone',cost:5,class:'Toxic',verified:{date:V,rulings:['R-020','R-072']},
    passives:[{on:'afterDamage',oncePer:'round',to:'victim',if:(g,u,c)=>hostHit(u,c)&&c.target.hpNow>0&&Phase.effectiveAP(c.target)>0,effects:[{stat:{apNow:-1}}]}],
    abilities:[{name:'Echolocation Venom',passive:true,drone:true,cost:0,text:"Once per round, when the host Mech attacks, the target Mech's Armor Points (AP) are reduced by an additional 1 Point."},
      {name:'Sonic Confusion',drone:true,oncePerGame:true,cost:0,range:1,forceTarget:true,text:"Once per game, during the Resolution Phase, you may force an enemy Mech in range to attack a different valid target of your choice. This attack must target the other Mech if possible.",effects:[{status:'confused',rounds:1,at:true}]}]},
  thermal:{kind:'armor',name:'Ablative Thermal Armor',cost:3,classes:['Pyro','Lightning'],verified:{date:V,rulings:['R-026']},immune:[{names:['overheated','burned']}],
    abilities:[{name:'Effect',passive:true,cost:0,text:"Negates status conditions like 'Overheated' and reduces incoming ATK damage from Pyro and Lightning Mechs by half (rounded down). If this Armor is given to a Pyro or Lightning Mech they will gain 2\u00d7 bonus armor."}]},
  cryo:{kind:'armor',name:'Cryo-Insulated Frost Armor',cost:3,classes:['Arctic'],verified:{date:V,rulings:['R-004','R-073']},immune:[{names:['frozen','slowed'],fromClass:['Arctic']}],
    abilities:[{name:'Effect',passive:true,cost:0,text:"Prevents freezing or speed-reduction effects from Arctic Mechs. Grants +2 AP when deployed in cold-themed Zone cards. If this armor is given to a Arctic Mech it will gain 2\u00d7 bonus armor."}]},
  hydro:{kind:'armor',name:'Hydro-Sealed Pressurized Plating',cost:4,classes:['Aqua','Toxic'],verified:{date:V,rulings:['R-026','R-073']},immune:[{names:['corrosion','toxic','toxin','drenched'],fromClass:['Aqua','Toxic']}],
    abilities:[{name:'Effect',passive:true,cost:0,text:"Prevents corrosive damage or speed penalties from Aqua and Toxic class attacks. Aqua attacks deal 0 damage to this armor. If this armor is given to an Aqua or Toxic Mech they will gain 2\u00d7 bonus armor."}]}
};
// The market the PvP engine sells from.
const market=Object.fromEntries(Object.entries(items).map(([k,v])=>[k,{name:v.name,kind:v.kind,cost:v.cost,...(v.class?{class:v.class}:{}),...(v.classes?{classes:v.classes}:{})}]));
// Passives of a Mech include those of its attached drone; its ability slots 3 and 4 are the drone's.
const passivesOf=u=>[...(defs[u.id]?.passives||[]),...(items[u.support]?.passives||[])];
const abilitiesOf=u=>[...(defs[u.id]?.abilities||[]),...(defs[u.id]&&items[u.support]?(items[u.support].abilities.map(a=>({...a,drone:true}))):[])];
const get=id=>defs[id]||null;
root.CardDefs={defs,items,market,get,passivesOf,abilitiesOf};if(typeof module!=='undefined')module.exports=root.CardDefs;
})(typeof globalThis!=='undefined'?globalThis:this);
