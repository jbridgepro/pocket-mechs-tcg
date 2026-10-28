# Verified card text

Transcribed by reading each card image directly (2026-10-28). Meter order: ATK / HP / AP / EP / SP / SpPh.
"Badge" = the number in the left circle of an ability. "js" = value in `dist/asset-mechs.js`.
Stat mismatches between art and js are flagged **STAT≠** and logged in rulings-log.md.

## Mechs

### Absol — Shadow — art 7/8/7/8/4/3 — **STAT≠** (js 6/6/4/5/4/2)
- **Precognitive Shield** (badge 2, Passive): Absol can never be surprised by a higher-Phase attack. Once per turn, if an attack of any kind would reduce Absol's HP, this Mech immediately shifts down one Speed Phase (to a minimum of Phase 1) before damage is calculated, potentially nullifying the attack based on its original Targeting Range.
- **Unavoidable Disaster** (badge 4, Active, Costs 4 EP): Target 1 enemy Mech on the battlefield, regardless of Speed Phase. Deal 4 damage to that target's HP directly, ignoring Armor. If this Mech is at Phase 1, it may attack an additional time this round, targeting any Mech within 1 Speed Phase of itself (even if already attacked by another Mech). This additional attack deals its standard ATK damage. This ability cannot be used in consecutive rounds.

### Articuno — Arctic — art 7/9/7/4/5/3 — matches js
- **Absolute Zero Flurry** (badge 8 EP): Spend 1 EP to freeze up to 2 target mechs in the same speed phase as Articuno for 1 round. While frozen, targeted mechs cannot attack, and their Armor Points are reduced to 0 for that round. — **badge 8 vs text 1 (R-001)**
- **Eternal Ice Blizzard** (badge 4 EP): Spend 3 EP to create a massive blizzard. Choose up to 2 target mechs in your current Speed Phase. Deal 5 damage to each. Affected mechs have their Speed Phase reduced by 1 for 3 rounds. — **badge 4 vs text 3 (R-002)**
- Flavor: A legendary avian mech that controls the frost with its crystalline wings. When it flies, it is said that deep snow is sure to fall.

### Beedrill — Insect — art 5/4/4/3/2/1 — matches js
- **Twin-Stinger Barrage** (badge 2 EP): Deals 2 hits of ATK damage. For each hit, the target Mech gains 1 Toxin Token. If the target has 3 or more Toxin Tokens, this ability deals an additional 3 damage!
- **Toxic Rear-Barb Strike** (badge 3 EP): Target 1 Mech in a Speed Phase adjacent to this Mech. Deals double ATK damage and applies 3 Toxin Tokens. Remove this Mech from the Battlefield and redeploy it during your next turn's Setup Phase.

### Blastoise — Aqua — art 6/6/10/8/8/4 — **STAT≠** (js 7/9/3/3/3/3)
- **Ability 1: Hydro-Sonic Pressurized Barrage & Drench Protocol** (badge 7 EP): (Action) Deal 4 ATK damage to a primary target, and 2 ATK damage to each enemy in its flanking speed phases. The primary target is afflicted with the DRENCHED status condition. Overdrive: Can repeat the primary target damage for +2 EP.
- **Ability 2: Aqua-Shell Fortress & Cannon Synergy** (badge 6 EP): (Action) This Mech gains +4 AP and draws a support card. While this Mech has AP, all attacks it makes deal +1 damage. If this Mech loses all AP, remove this effect and it deals 2 unblockable damage to one enemy within Range.

### Blaziken — Pyro — art 8/7/6/6/5/2 — **STAT≠** (js 7/7/3/3/3/2)
- **Blazing Combat** (badge 3 EP): Deal 2 damage to each enemy within range. If this mech has 3 or more Armor Points, this attack gains +2 ATK and ignores 1 Armor Point from each target. (Cost: 3 EP)
- **Overheat Acceleration** (badge 5 EP): This mech gains +2 Speed Phase and +2 ATK until the end of the round. If this mech defeats an enemy, it may move up to 2 Speed Phases. (Cost: 5 EP)

### Breloom — Combat — art 4/7/6/5/3/3 — matches js (implemented)
- **Spore Launcher** (badge 2 EP): Deal 2 ATK damage to the target. If the target is within 1 Speed Phase of this mech, reduce its ATK by 1 until the end of the round.
- **Mushroom Stomp** (badge 3 EP): Deal 4 ATK damage to the target. If this attack defeats the target, restore 2 HP to this mech.

### Charizard — Pyro — art 8/8/6/7/8/3 — **STAT≠** (js 8/8/5/6/4/2)
- **Draconic Inferno** (badge 3 EP): Deal 2 damage to each enemy within range. If this mech has at least 1 Energy Point, the damage dealt is increased by 1 for each Energy Point spent. (Cost: 3 EP)
- **Sky Reign Blitz** (badge 6 EP): Once per turn, you may move this mech up to 2 Speed Phases forward. While in the same Speed Phase as the target, this mech gains +2 ATK and +2 HP. (Cost: 6 EP)

### Chien Pao — Arctic — art 6/7/8/3/0/1 — matches js
- **Avalanche Leap** (badge 1 EP): Once per round, Chien Pao may change its Speed Phase by 1 (up or down). If this ability is used to move to Phase 1, it gains +2 ATK for this round.
- **Snowstorm Ambush** (badge 3 EP): Deal 5 damage to target Mech within your current Speed Phase range. If the target has lower AP than your ATK, it becomes 'Frozen' (cannot attack next round).
- Flavor: This Mech Control 100 tons of fallen snow. It plays around innocently by leaping in and out of avalanches it has caused.

### Decidueye — Shadow — art 6/8/7/5/4/3 — **STAT≠** (js 7/7/2/4/3/2; js class Aerial vs art Shadow)
- **Shadow Archer** (badge 3, Passive): This Mech gains +1 ATK for each enemy Mech that has attacked already until the end of the round. While the Mech is in the Frontline (Phase 1), it cannot be targeted by attacks from Mechs that are in a faster Speed Phase (Phase 0 and lower).
- **Long Range Shot** (badge 2, Active): Choose 1 enemy Mech within 3 Speed Phases and deal 2 ATK damage. This attack ignores enemy Armor.

### Deoxys — Cosmic — art 5/8/5/7/5/2 — matches js
- **DNA Overcharge** (badge 5 EP): Consume 5 EP to gain DNA OVERCHARGE for this round. While DNA OVERCHARGE is active, add +2 ATK, and all damage from this mech to enemy Armor and HP is doubled. At the end of the round, take 3 AP and 3 HP damage as the DNA destabilizes.
- **Quantum Reconstruction** (badge 5 EP): Choose and immediately gain one of the following forms. Defense Form: +4 HP +4 AP −2 ATK −2 SpPh. Attack Form: +5 ATK +1 EP −1 HP −1 AP −3 SP. Speed Form: +2 SpPh (+2 ATK) −2 HP −2 AP.

### Dragonite — Draconic — art 7/9/8/4/3/1 — matches js
- **Oceanic Rescue Beacon** (badge 2 EP): When a friendly or enemy Mech within your Speed Phase is attacked, you may choose to take the damage for that Mech instead, using your Armor Points. Gain 2 Scrap Points if successful.
- **Draconic Acceleration** (badge 3 EP): Once per round, you may pay 3 Energy Points to change this Mech's Speed Phase to any other Phase (0 to 5) for the remainder of the round. — Phase 0 does not exist (R-005)

### Drapion — Toxic — art 6/7/6/4/5/3 — **STAT≠** HP, SP (js 6/8/6/4/3/3)
- **Poisoned Strike** (badge 3 EP): Deals damage to the target and applies a Toxic effect. The target loses 1 Armor and 1 Heart Point at the start of its next 2 turns (cannot reduce below 1).
- **Ambush from the Abyss** (badge 2 EP): If this mech is in a lower Speed Phase than the target, it can move 1 Speed Phase and immediately make an attack. If the attack defeats the target, gain 1 Scrap Point.

### Empoleon — Aqua — art 6/8/8/4/6/3 — **STAT≠** (js 7/8/6/5/4/3)
- **Ability 1: Aqua Accel Slice** (no badge number; text cost 2 EP): (Action) Spend 2 EP. Accelerate Empoleon by 1 Speed Phase. Deal 3 ATK damage to an enemy unit in your new Speed Phase.
- **Ability 2: Steel Surge Emblem** (no badge number; text cost 3 EP): (Action) Spend 3 EP. Restore 2 AP to Empoleon and deal 3 ATK damage to an enemy unit in an adjacent or lower Speed Phase.

### Gardevoir — Cosmic — art 9/8/8/8/6/3 — **STAT≠** (js 6/7/5/7/4/3)
- **Black Hole Creation** (badge 2 EP): Spend 2 EP to pull any target enemy Mech into Gardevoir's current Speed Phase and deal 2 ATK damage, bypassing AP.
- **Guardian Presence** (badge 3 EP): Until the end of the round, this Mech and all allied Mechs within the same Speed Phase gain +2 AP and cannot be lowered below 1 HP by enemy abilities.

### Glaceon — Arctic — art 4/6/6/5/3/3 — matches js
- **Sub-Zero Precision Lance** (badge 3 EP): Activate: Deals 4 direct damage to an opposing Mech. Target is then Frozen for 1 turn.
- **Frost-Guard Barrier** (badge 2 EP): Activate: When this Mech takes damage, you may spend up to 2 Energy Points to reduce the incoming damage by 1 per point spent (max reduction 2). This unit is immune to all status conditions while the Barrier is active.

### Goodra — Draconic — art 6/10/7/5/4/4 — matches js
- **Slime Coating — Active Ability** (badge 2 EP): When Goodra or an adjacent friendly Mech takes damage, you may pay 2 Energy Points. For the next two attacks, reduce all damage taken by 1, and the attacker receives 1 stack of the Corrosion status effect.
- **Toxic Deluge — Active Ability** (badge 3 EP): Once per round, you may pay 3 Energy Points to place a Toxic Zone token in an adjacent square. Any Mech entering or ending its turn in a square with this taken takes 2 ATK damage (ignores Armor). — "adjacent square" has no digital equivalent (R-006)

### Greninja — Aqua — art 5/10/4/8/6/1 — matches js
- **Ability 1 (Attack): 'Hidden Senses'** (badge 1, text "EP Cost: 1 EP"): (Continuous) Greninja can target mechs in any Speed Phase. Greninja cannot be targeted by Mechs that have not attacked it during the current turn.
- **Ability 2 (Attack): 'Compressed Water Shuriken'** (badge 2, text "EP Cost: 3 EP"): Deal ATK +2 damage to a target Mech in your range. If the target has 0 Armor Points, deal 2 additional damage directly to Heart Points. — **badge 2 vs text 3 (R-003)**; Ability 1 "cannot be targeted by Mechs that have not attacked it" is circular (R-007)

### Heracross — Insect — art 6/6/7/5/3/3 — matches js
- **Overcharge Thrust** (badge 2 EP): Spend 2 EP. Add +2 ATK and +1 SPEED for this round. Take 1 Heart Point damage at the end of the round.
- **Scarab Shield Breaker** (badge 3 EP): Spend 3 EP. Deal ATK damage equal to this mech's current Heart Point value. After damage is dealt, reduce this mech's Heart Point value by 1.

### Hitmonchan — Combat — art 5/6/4/3/2/2 — matches js
- **Pulse Punch Blitz** (badge 2 EP): Once per round, when this Mech performs an Attack, it can target an additional enemy Mech within targeting range. Both targets receive damage from the attack.
- **Undispleted Fist** (badge 3 EP): Once per round, after making a successful Attack, you may immediately restore 2 of this Mech's Armor Points. (title as printed; likely "Undisputed")

### Hitmonlee — Combat — art 6/8/5/4/3/2 — matches js
- **Hyper Kick** (badge 3 EP): Once per round, after making a successful attack, you may move this Mech to adjacent Speed Phase without using a Speed modification action. If you do, it may perform an additional attack against a different target in its new Speed Phase.
- **Stretch Strike** (badge 2 EP): Once per round, when this Mech performs an Attack, you may increase its Attack Points (ATK) by 1. For this attack only, you may target an enemy Mech that is one Speed Phase further away than your normal targeting range.

### Ho-Oh — Aerial — art 7/9/8/6/5/2 — matches js
- **Regenerative Plumage** (no badge, passive): This Mech restores 1 Heart Point at the start of each of your turns. As long as this Mech remains on the field, all other allied AERIAL-class Mechs are unaffected by negative status effects.
- **Rainbow Wing Overdrive** (badge 3 EP): All allied Mechs gain +1 ATK and +1 SpPh this round. If any allied Mech (including Ho-Oh) is destroyed, it is not placed in the Scrap Pile and instead has its HP set to 1. Limit one resurrection per Mech. — last line is clipped by the meter row; "Limit one resurrection per Mech" is the legible tail (R-008)

### Infernape — Pyro — art 9/6/4/7/3/1 — matches js
- **Fist Flame Barrage** (badge 3 EP): Pay 3 Energy Points to change this Mech's next attack to target all enemy Mechs within its Targeting Range (current Speed Phase, plus one stage above and below). Each targeted Mech takes this Mech's base ATK -2. This damage ignores AP.
- **Blaze of Glory (Rage)** (badge 5 EP): If this Mech has 3 or less HP, its base ATK is permanently increased by +3, and all abilities require 1 less EP to activate. This bonus is removed if HP goes above 3. — "permanently" vs "removed if HP goes above 3" contradict (R-009); badge 5 on a passive (R-010)

### Jolteon — Lightning — art 5/5/5/8/5/1 — **STAT≠** (js 6/6/4/6/4/1)
- **Conductive Fur** (badge 3, Passive): This Mech is immune to forced Deceleration. When this Mech is targeted by a direct attack, deal 1 AP damage back to the attacker as recoiling electricity.
- **Volt-Charge Dash** (badge 2): Pay 2 EP: Accelerate this Mech by 1 Phase. This Mech may target units within 2 Speed Phases for this round only.

### Leafeon — Plant — art 5/7/6/8/4/1 — matches js
- **Solar Regeneration** (badge 4 EP): While in sunny conditions, you may pay 4 Energy Points at the start of your turn. If paid, heal 2 Heart Points. This ability can heal above maximum HP (up to 9 total HP). — "sunny conditions" has no digital equivalent (R-004)
- **Eco-Blade Amplifier** (badge 2 EP): Pay 2 Energy Points. For the remainder of this round, this Mech's next attack inflicts 1 unblockable damage to the opponent's Heart Points and increases its Attack value by 3 if it has exactly 0 Armor Points.

### Lugia — Aerial — art 8/10/9/7/4/1 — matches js
- **Aero Blast** (badge 3 EP): Spend 3 EP. Deal ATK +2 damage. This attack ignores all Armor Points and hits Heart Points directly. If this mech is in Speed Phase 1, it may attack an additional time this round.
- **Tidal Shielding** (badge 2 EP): Spend 2 EP. Instantly restore up to 4 Armor Points. If Armor is full, apply this to Heart Points instead. While this shield is active, the mech is immune to status effects. ("Almor" misprint on card)

### Lycanroc — Beast — art 4/7/7/4/3/3 — **STAT≠** (js 7/6/4/4/3/2)
- **Midnight Pounce** (EP 3): If this Mech is in Speed Phase 1 or 2, it can target any enemy Mech within 2 Speed Phases (instead of 1). After the attack, this Mech gains +4 ATK.
- **Steadfast Hunter** (EP 2): When this Mech takes damage, you may reduce the damage by 1 (minimum 1). If you do, this Mech gains +1 AP and can make 1 additional attack this round (once per round).

### Manectric — Lightning — art 7/6/4/8/5/2 — matches js
- **Static Discharge** (badge 4): If this Mech would take Armor Point damage, you may instead pay 4 EP to deal 3 ATK damage to the attacking Mech. This effect triggers only once per round.
- **Thunderbolt Surge** (badge 3): Pay 3 Energy Points to choose an enemy Mech in targeting range. This attack ignores up to 4 Armor Points and deals 7 ATK. If this Mech has not moved this round, its Speed Phase is shifted to Phase 1 until the end of the next round.

### Milotic — Aqua — art 7/9/8/4/3/2 — matches js
- **Hypnotic Majesty** (badge 3 EP): (3 EP) Choose an opposing Mech within Targetable Range. That Mech must skip its next Attack Phase and reduce its SP to 0 for 2 turns. If it already has 0 SP, it takes 1 point of Armor damage.
- **Chrono-Cleanse** (badge 2 EP): (2 EP) Cleanse all negative state modifiers and effect tokens from this Mech and all friendly Mechs within Targetable Range. This Mech's next ability cost is reduced by 1 EP. This action cannot be prevented.

### Noivern — Draconic — art 6/7/6/5/3/3 — **STAT≠** (js 7/6/3/3/3/1)
- **Sonic Wave** (badge 3 EP): This Mech can target enemy Mechs within 2 Speed Phases of its current phase. Deal 3 ATK damage and, if the target is in the same Speed Phase, it cannot attack next round.
- **Sky Roost** (badge 2 EP): Once per round, you may move this Mech to a different Speed Phase. If you do, heal 2 HP and gain +2 ATK until the end of the round.

### Pikachu — Lightning — art 3/6/4/5/8/1 — matches js
- **Static Discharge (Counter)** (badge 2 EP): COUNTER: If this mech is attacked, deal 2 direct damage to the attacker. This effect triggers after damage is resolved. Can trigger or [sic] once per turn. ("or" is a misprint; read as "once")
- **Overcharge Storm (Action)** (badge 4 EP): Select target Zone. For the next round, all non-Lightning Class Mechs entering or starting their turn in that Zone take 1 dimage [sic: damage]. This mech's SpPh increases by 1 for the round. — "Zone" has no digital equivalent (R-004)

### Salazzle — Toxic — art 3/4/4/5/4/2 — matches js
- **Pheromone Mist** (badge 3 EP): Releases a gas that creates an irresistible illusion. Target enemy must attack one of its own allies if able, and is Beguiled (cannot target Salazzle, −2 ATK) for 1 round.
- **Corrosive Harem** (badge 2 EP): Surrounds Salazzle with a cloud of highly corrosive, sweet-smelling toxins. This must forces [sic] nearby enemies to be Beguiled, and can inflict Corrosion (constant damage) on all enemy mechs, regardless of armor. — "can inflict" is optional/unclear; Corrosion damage amount unspecified (R-011)

### Sandslash — Earth — art 7/9/8/4/3/3 — matches js (card title reads "SANDSLASH")
- **Dig & Spike Trap** (badge 3 EP): If you have fewer active Mechs than the opponent, you may burrow to change this Mech's Speed Phase to Phase 5. If you do, you cannot be targeted this round. In the next round, return to your original Speed Phase and make a standard attack against an adjacent target that deals +2 ATK.
- **Crushing Claw & Rapid Spin** (badge 5 EP): Spend 5 Energy Points to make a devastating sweeping claw attack against one target, dealing full damage plus 3. If the target's Armor is destroyed, you may immediately make another standard attack on an additional target in the same Speed Phase.

### Skarmory — Aerial — art 7/8/9/6/3/2 — matches js
- **Steel Wing** (badge 2 EP): When attacking an enemy with a lower Speed Phase, this Mech may add +2 ATK for that attack. If the attack reduces Armor to 0, it inflicts 1 damage directly to Heart Points. This ability can be used once per turn.
- **Spikes Sweep** (badge 4 EP): This Mech may move to an adjacent Speed Phase (higher or lower) and deal 3 damage to two different enemy Mechs in that Phase. For every Mech within that Speed Phase, it takes 1 point of Armor damage from the spikes. — "it" ambiguous: Skarmory or the targets (R-012)

### Sylveon — Cosmic — art 7/10/6/3/2/3 — matches js
- **Tranquil Aura** (badge 2 EP): Once per round, this mech can emit a soothing wave. Reduce the ATK of all enemy Mech within Phase range by 3 until the end of the turn. This ability cannot be countered.
- **Piercing Fairy Strike** (badge 3 EP): Deals direct damage to Draconic Mechs. Sylveon's Speed Phase decrease by 1 and Armor Points decrease by 3. — damage amount unspecified; "Sylveon's … decrease" reads as a self-cost (R-013)

### Talonflame — Aerial (dual Aerial/Pyro icons) — art 6/7/6/5/4/2 — matches js
- **Sky Strike** (no EP badge): Once per round, Talonflame may change its Speed Phase by 1 (up or down). If this ability is used to move to Phase 1, it gains +2 ATK for this round.
- **Blazing Dive** (no EP badge): Deal 4 damage to target Mech within your current Speed Phase range. If the target has lower AP than your ATK, it becomes 'Burned' (cannot attack next round). — no cost printed on either ability (R-014)
- Flavor: The skies are its domain, and fire is its weapon.

### Torterra — Plant — art 5/9/8/3/2/5 — matches js
- **Forest Guard** (badge 2 EP): Gain 4 Armor Points. If you have 2 or more Scrap Points, also gain 2 Heart Points.
- **Herd Migration** (badge 3 EP): Move up to 2 other friendly Plant Mechs up to 1 Speed Phase. Gain 1 Scrap Point for each Mech moved.

### Typhlosion — Pyro — art 9/7/6/6/8/3 — matches js (card title misprinted "TYPHOLOSION")
- **Ability 1 (Defensive): Rage Peak** (badge 3 EP): When this mech takes damage, the attacker takes 2 direct HP, double this effect. This ability can trigger once per turn. — "double this effect" ambiguous: 4 damage? or doubles something else (R-015)
- **Ability 2 (Attack): Cinderblast Explosion** (badge 6 EP): A devastating, wide-area attack. Deals damage equal to ATK + 4 (total 13 damage) to one target. After use, this mech's SpPh becomes Phase 5 and it cannot attack for one turn. — "wide-area" but "one target" (R-016)

### Tyranitar — Earth — art 10/8/10/7/6/4 — matches js
- **Mountain Smash (Attack)** (badge 2 EP): Declare an Attack. If this attack hits, deal an additional [4] unpreventable damage. If the target mech has fewer than [4] HP remaining, destroy it immediately and gain [2] SP. Can only target enemies within Speed Phase [4] and [5].
- **Unyielding Ramrock Armor (Defensive)** (badge 3 EP): Activate when attacked. Prevent all AP damage from one attack. This ability can be used once per Round. If the attacking mech has a Speed Phase higher than [3], this ability cannot be used.

### Umbreon — Shadow — art 2/10/8/6/5/4 — **STAT≠** (js 5/7/6/5/3/3)
- **Moonlit Guard** (badge 3, Passive): This Mech gains +1 AP for each enemy Mech within 1 Speed Phase. While this Mech has 3 or more AP, it cannot be targeted by abilities or attacks from Mechs with a higher Speed Phase.
- **Shadow Bind** (badge 2, Active): Targets 1 enemy Mech within 1 Speed Phase. That Mech cannot move or use abilities until the end of this round. Costs 2 EP.

### Zangoose — Beast — art 5/6/4/5/5/3 — matches js
- **Feral Claw Rage** (badge 3 EP): Pay 3 EP. This Mech can target any enemy Mech, regardless of Speed Phase positioning, for this round. Gain +1 ATK for this round. If this Mech has 3 or fewer HP, gain +3 ATK instead.
- **Rivalry Surge** (badge 4 EP): (Once per round) Pay 4 EP. Target an enemy Mech. This Mech deals additional damage equal to the total combined SP of all friendly BEAST Class Mechs currently in play. Reduce SP on this Mech by 2.

## Support drones

Cost is the printed Total Cost / SP Cost. "Market" = entry in the `pvp-engine.js` market.

### Aipom — Support Mech Drone — Beast — 4 SP — not in market
- **Support Ability 1: Tight-Grip Salvage**: When deploying this card, attach up to two Equipment cards from your discard pile to this card's host Mech without paying their cost.
- **Support Ability 2: Tail-Hand Repair**: Once per round, when the host Mech attacks, choose an attached Equipment card. That Equipment's effect may be activated an additional time this turn. — equipment has no discard pile or activatable effects today (R-017)

### Glalie (file `arctic-support-drone.jpg`, bundled as "Arctic") — Support Mech Drone — Arctic — 3 SP — not in market
- **Support Ability 1: Ice Shield**: When this Support Drone is deployed, the host Mech gains +2 AP. While the host Mech has Armor, it gains an additional +1 AP.
- **Support Ability 2: Frost Bond**: While this Support Drone is attached to its host Mech, the host Mech gains +1 EP at the start of each of your turns. If the host Mech would be damaged, this Support Drone can absorb the first 1 damage (prevent 1 point of damage). — card name is GLALIE; bundle calls it "Arctic" (R-018)

### Celebi — Support Mini Mech — Plant — 3 SP — not in market
- **Support Ability 1: Timewarp Heal**: Once per round, when this Mini Mech is removed from the field (by any effect), you may return it to the field at the end of the turn with +2 HP. (This does not count as a normal deployment.)
- **Support Ability 2: Nature's Restoration**: Once per game, you may target 1 Mech (ally or yourself) within 2 spaces. Remove up to 2 damage counters and heal 2 HP. If the target is a Plant Mech, also remove 1 negative status effect. — a Mini Mech with its own HP, and "spaces", do not exist digitally (R-019)

### Diglett — Support Mech Drone — Earth — 4 SP — market 4 ✔
- **Support Ability 1: Areal Terrain Adjust**: Once per round, when the host Mech attacks, you may adjust the host's battlefield terrain to increase its Armor Points (AP) by 1 (max 10), or increase the target's damage taken by 1 Point. This must be a 'Class: Earth' host Mech.
- **Support Ability 2: Seismic Burrow**: Once per game, during the Resolution Phase, you may decrease the host Mech's Speed Phase by 1 stage. While underground (indicated by this ability's use), the host Mech is untargetable by standard attacks until the next Economy Step. — "Resolution Phase" / "Economy Step" are not digital steps (R-020)

### Falinks — Support Mech Drone — Combat — 2 SP — not in market
- **Phalanx Formation**: Once per turn, when this Support Drone is attached to your Mech, you may give that Mech +1 AP and +1 DEF until the end of the turn. — no DEF stat exists (R-021)
- **United Assault**: When your host Mech attacks, if it is at full HP, this Support Drone allows the host to deal +1 additional damage. (This damage is applied before damage reduction.)

### Flaaffy (card title misprinted "FLAFFY") — Support Mech Drone — Lightning — 7 SP — market 7 ✔
- **Support Ability 1: Thundercloud Shield**: Deploy Phase: When this Drone is first deployed, the host Mech gains 2 temporary Armor Points (AP). These AP are removed at the start of the Resolution Phase.
- **Support Ability 2: Overcharge Booster**: Economy Step: At the start of this step, the host Mech may spend 1 Energy Point (EP) to have its attacks deal +1 un-avoidable damage this round. — "Resolution Phase" / "Economy Step" (R-020)

### Flapple — Support Mech Drone — Draconic — 3 SP — not in market
- **Ripening Aura**: Once per turn, when this Support Drone is attached to its host Mech, the host gains +1 ATK and +1 EP until the end of the turn.
- **Dragon Fruit Boost**: When this Support Drone is attached to its host Mech, the host can use one additional Energy Point (EP) to activate an ability each turn. — meaning unclear: one extra EP of spend, or one extra ability per turn (R-022)

### Hoothoot — Support Mech Drone — Aerial — 2 SP — not in market
- **Support Ability 1: Chrono-Recalibration**: Once per round, during the Resolution Phase, if the host Mech did not attack, it may gain 1 Energy Point (EP).
- **Support Ability 2: Advanced Keen Eye**: Once per round, when the host Mech attacks, you may reveal up to 2 unplayed cards from the target opponent's hand. For each Mech card revealed, the host Mech's ATK is increased by 1 for this attack.

### Raboot — Support Mech Drone — Pyro — 4 SP — not in market
- **Support Ability 1: Quick Steps**: Raboot's high-speed movements and battle instincts increase the host Mech's agility, granting +1 Speed Phase and +1 ATK until the end of the round.
- **Support Ability 2: Team Spirit**: Raboot's loyal and determined nature boosts the host Mech's resolve. Once per round, when the host Mech takes damage, it gains +2 AP until the end of the round.

### Reuniclus — Support Mech Drone — Cosmic — 7 SP — market 7 ✔
- **Support Ability 1: Cosmic Nexus**: Once per round, during the Resolution Phase, you may increase the Host Mech's ATK and AP by +1 for the duration of its first attack in the round.
- **Support Ability 2: Harmonious Barrier**: Once per game, during the Resolution Phase, when an attack hits the Host Mech, you may reduce the damage to its AP and HP by -2 for that attack.

### Spinarak — Support Mech Drone — Insect — 4 SP — not in market
- **Support Ability 1: Entangling Restraints**: Once per game, during the Combat Phase, when your host Mech attacks, you may attach an 'Entanglement' token to the target opponent's Mech. While Entangled, the opponent's Mech cannot change speed phases and cannot retreat. If the host Mech moves, this token is removed.
- **Support Ability 2: Phasing Arachno-Camo**: Once per round, when your host Mech is targeted for an attack, you may force the opponent to discard the top card of their deck. If the discarded card is a Mech card, the attack misses and the host Mech cannot be targeted again this round. — mills the opponent's deck; "Combat Phase" not a digital step (R-020, R-024)

### Squirtle — Support Mech Drone — Aqua — 6 SP — not in market
- **Support Ability 1: Hydro-Aura**: Once per round, when an allied 'Aqua' class Mech on the same zone is targeted by an attack, you may grant it +2 Armor Points (AP) before damage is calculated. If that allied Mech is at full HP, it also gains 1 temporary Energy Point (EP). (This ability can be used once per turn).
- **Support Ability 2: Hydrant Stream**: Once per round, when an enemy Mech accelerates into the same phase as your host Mech, you may trigger this ability. All enemy Mechs in that phase have their Attack Points (ATK) reduced by -1 for the remainder of the round. — "zone" (R-004); "accelerates into" must hook phase-shift events (R-025)

### Zubat — Support Mech Drone — Toxic — 5 SP — market 5 ✔
- **Support Ability 1: Echolocation Venom**: Once per round, when the host Mech attacks, the target Mech's Armor Points (AP) are reduced by an additional 1 Point.
- **Support Ability 2: Sonic Confusion**: Once per game, during the Resolution Phase, you may force an enemy Mech in range to attack a different valid target of your choice. This attack must target the other Mech if possible. — "Resolution Phase" (R-020)

## Equipment

All three: [Equipment – Armor Upgrade], printed "ARMOR: +3 AP". Market columns match (3 / 3 / 4 SP; class lists match).

### Ablative Thermal Armor (Anti-Pyro / Anti-Lightning) — cost 3 — market 3 ✔
- **Effect**: Negates status conditions like 'Overheated' and reduces incoming ATK damage from Pyro and Lightning Mechs by half (rounded down). If this Armor is given to a Pyro or Lightning Mech they will gain 2× bonus armor.
- Flavor: Designed with heat-dissipating ceramic tiles and grounding cables to shrug off high-voltage surges and plasma fire.

### Cryo-Insulated Frost Armor (Anti-Arctic) — cost 3 — market 3 ✔
- **Effect**: Prevents freezing or speed-reduction effects from Arctic Mechs. Grants +2 AP when deployed in cold-themed Zone cards. If this armor is given to a Arctic Mech it will gain 2× bonus armor. — "Zone cards" (R-004)
- Flavor: Multi-layered aerogel lining that prevents internal fluid freeze-ups.

### Hydro-Sealed Pressurized Plating (Anti-Aqua / Anti-Toxic) — cost 4 — market 4 ✔
- **Effect**: Prevents corrosive damage or speed penalties from Aqua and Toxic class attacks. Aqua attacks deal 0 damage to this armor. If this armor is given to an Aqua or Toxic Mech they will gain 2× bonus armor. — "0 damage to this armor" vs the engine zeroing all Aqua damage to the host (R-026)
- Flavor: Designed with rubberized gaskets and positive-pressure internal seals that keep out fluids and chemical agents.
