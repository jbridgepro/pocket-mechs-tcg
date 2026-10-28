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
  ]}
};
const get=id=>defs[id]||null;
root.CardDefs={defs,get};if(typeof module!=='undefined')module.exports=root.CardDefs;
})(typeof globalThis!=='undefined'?globalThis:this);
