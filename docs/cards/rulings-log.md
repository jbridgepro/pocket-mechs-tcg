# Rulings log

Every place where a card contradicts itself, is ambiguous, or references a system the digital game lacks.
**Approved 2026-10-28** (all rulings as proposed; R-001a option (b): Articuno's Absolute Zero Flurry costs 1 EP; R-023: printed art stats and classes are authoritative).
Original wording: all entries were proposed until approved. A card is not implemented until its rulings are approved.
Decided already (see decisions.md): **badge EP wins over body-text EP (Q1)**; reactions auto-trigger (Q2).

Verified text: [verified-card-text.md](verified-card-text.md). Machine-readable: `dist/card-text.json`.

## A. Cost conflicts (badge vs text) — Q1 applied

| ID | Card / ability | Badge | Text | Proposed | Status |
|----|----------------|-------|------|----------|--------|
| R-001 | Articuno — Absolute Zero Flurry | 8 EP | "Spend 1 EP" | Cost 8 (badge). Very expensive for a 4-EP mech: Articuno (EP 4) can never afford it. See R-001a. | approved |
| R-002 | Articuno — Eternal Ice Blizzard | 4 EP | "Spend 3 EP" | Cost 4 (badge) | approved |
| R-003 | Greninja — Compressed Water Shuriken | 2 | "EP Cost: 3 EP" | Cost 2 (badge) | approved |

**R-001a** needs your call: with badge-wins, Articuno's first ability (cost 8) exceeds its printed EP 4 and is unusable. Options: (a) keep 8 and accept it is dead text, (b) use the text value 1 for this card only, (c) cap at the mech's max EP.
Recommended: **(b)**, since 8 is almost certainly a typo for the printed 1, and the printed art stat line (EP 4) makes 8 impossible.

Abilities with no badge number (Talonflame ×2, Ho-Oh passive, Empoleon ×2 which show an icon only): see R-014.

## B. Stat mismatches: art vs `asset-mechs.js`

| ID | Finding |
|----|---------|
| R-023 | 12 of 40 mechs have printed meters that differ from the bundled stats: Absol, Blastoise, Blaziken, Charizard, Decidueye, Drapion, Empoleon, Gardevoir, Jolteon, Lycanroc, Noivern, Umbreon. The other 28 match exactly. Two also differ in class: Decidueye (art Shadow, js Aerial) and Lycanroc (art Beast, js Earth). Details in the per-card headers of verified-card-text.md. |

Class matters: Aerial attacks reach any phase (pvp-engine), armor and Hydro/Thermal rules key off class, and Beast synergy (Zangoose, Rivalry Surge) counts BEAST mechs.
Proposed: **printed art is authoritative**; update the 12 mechs' stats and the 2 classes, and note the balance impact in the Phase 5 report. Alternative: keep bundled stats and treat them as intentional digital balance (then the art no longer matches the in-game card). Needs your call. Status: **approved**.

## C. Systems the digital game does not have — Q3 adaptations

| ID | Reference | Cards | Proposed adaptation |
|----|-----------|-------|---------------------|
| R-004 | "Zone", "sunny conditions", "cold-themed Zone cards", "same zone" | Leafeon (Solar Regeneration), Pikachu (Overcharge Storm), Cryo armor, Squirtle (Hydro-Aura) | A Zone = one Speed Phase lane. "Sunny" is always satisfied in v1. Pikachu's token marks a phase lane for the next round. Cryo's +2 AP "in cold Zone cards" is deferred (no Zone cards); "same zone" = same Speed Phase. |
| R-005 | Phase 0 and 5+ | Dragonite, Decidueye, Typhlosion, Sandslash | Board is Phases 1–5. Dragonite may pick any phase 1–5. Decidueye's "faster phase (0 and lower)" reads as: not targetable from a lower-numbered phase while in Phase 1. Typhlosion/Sandslash go to Phase 5 (valid). |
| R-006 | "adjacent square" | Goodra (Toxic Deluge) | Place the token on a phase lane adjacent to Goodra; any Mech entering or ending its turn there takes 2 damage ignoring Armor, for 2 rounds. |
| R-007 | "cannot be targeted by Mechs that have not attacked it" is circular | Greninja (Hidden Senses) | Reading: Greninja can't be targeted by a Mech until Greninja has attacked that Mech this turn? Proposed: **enemy Mechs may only target Greninja after Greninja has attacked during the current turn.** Greninja itself may target any phase. |
| R-008 | Card text clipped by meter row | Ho-Oh (Rainbow Wing Overdrive) | Legible tail: "Limit one resurrection per Mech." Proposed: set HP to 1 instead of destroying, once per Mech, only while the +1 ATK/+1 SpPh effect is active this round. |
| R-020 | "Resolution Phase", "Economy Step", "Combat Phase", "Deploy Phase", "Setup Phase" | Diglett, Flaaffy, Hoothoot, Reuniclus, Spinarak, Zubat, Beedrill | Map: Setup/Deploy = deploy step of your turn; Combat = attack step; Economy Step = start of the round; Resolution = end of your turn. To be fixed in the engine's turn-step list. |
| R-024 | "discard the top card of their deck" | Spinarak | Implement as a real mill (opponent deck exists in both modes). Mech card = attack misses and the host is untargetable this round. |
| R-025 | "accelerates into the same phase" | Squirtle (Hydrant Stream) | Trigger on any enemy phase change that ends in the host's phase (including pulled/Gardevoir). |
| R-026 | "Aqua attacks deal 0 damage to this armor" | Hydro armor | Current engine zeroes **all** damage from Aqua attackers. Proposed: keep that (already playtested) rather than the narrower "0 to the armor". |

## D. Underspecified or contradictory printed text

| ID | Card | Issue | Proposed ruling |
|----|------|-------|-----------------|
| R-009 | Infernape — Blaze of Glory | "permanently increased +3" but "removed if HP goes above 3" | Live bonus: +3 ATK and −1 EP on all abilities while HP ≤ 3, recalculated each time HP changes. |
| R-010 | Absol, Decidueye, Jolteon, Umbreon, Infernape — passives with a badge number | Badge on a passive with no cost: SP? EP? | Treat the badge as printed rank only; passives cost 0. Infernape's badge 5 is also ignored. |
| R-011 | Salazzle — Corrosive Harem | "can inflict Corrosion" optional; amount unspecified; "nearby enemies" | Beguile all enemies within 1 phase for 1 round **and** apply 1 Corrosion stack to every enemy. Corrosion: lose 1 HP at end of each round, ignores armor, 2 rounds. |
| R-012 | Skarmory — Spikes Sweep | "it takes 1 point of Armor damage" — Skarmory or targets? | Each *enemy* in that phase takes 1 extra Armor damage; Skarmory is not harmed. |
| R-013 | Sylveon — Piercing Fairy Strike | "direct damage to Draconic Mechs" with no amount; "Sylveon's Speed Phase decrease by 1 and Armor decrease by 3" | Deal ATK as direct damage to one Draconic enemy; Sylveon pays 1 phase and 3 AP as a cost. |
| R-014 | Talonflame; Empoleon | No EP badge on Talonflame's abilities; Empoleon has icons only (text says 2 and 3 EP) | Talonflame: Sky Strike 1 EP, Blazing Dive 3 EP (parallel to Chien Pao). Empoleon: text costs 2 and 3. |
| R-015 | Typhlosion — Rage Peak | "attacker takes 2 direct HP, double this effect" | Proposed: the attacker takes **4 direct damage** (2, doubled). Pay the badge's 3 EP when the reaction fires. |
| R-016 | Typhlosion — Cinderblast Explosion | "wide-area" but "one target"; says ATK+4 = 13 total | One target, ATK+4 damage. 13 total assumes ATK 9; art ATK is 9. |
| R-017 | Aipom | Equipment discard pile and re-activatable equipment don't exist | Discard pile = your destroyed-equipment list (new). Tail-Hand Repair: grant the host an additional use of its equipment effect: deferred ("Not yet simulated"). |
| R-018 | Arctic drone | Card is named **Glalie**, bundle lists "Arctic" | Rename in-game to Glalie. |
| R-019 | Celebi (Mini Mech) | Own HP, "removed from the field", "damage counters", "within 2 spaces" | Treat as a drone: on host destruction, return Celebi to your hand once per round with +2 HP; Nature's Restoration targets a Mech within 2 phases. |
| R-021 | Falinks — "+1 DEF" | No DEF stat | +1 AP only. |
| R-022 | Flapple — Dragon Fruit Boost | "one additional Energy Point to activate an ability" | Host may spend 1 extra EP per turn beyond its current EP (EP may go to −1 until the next turn). Conservative alternative: +1 max EP this turn. |

## E. Status conditions — canonical definitions (proposed)

Cross-check against rulebook §6 in Phase 1; the rulebook wins on a conflict.

| Status | Definition |
|--------|-----------|
| Frozen (Articuno, Chien Pao, Glaceon) | Cannot attack. Armor counts as 0 where the card says so (Articuno only). Lasts 1 round. |
| Burned (Talonflame) | Cannot attack next round (as printed). |
| Drenched (Blastoise) | −1 EP at the start of its owner's turn for 2 rounds (no printed effect; **needs your call**). |
| Corrosion (Goodra, Salazzle) | See R-011. |
| Toxin tokens (Beedrill, Drapion) | Beedrill: tokens; at 3+ extra damage. Drapion: Toxic effect (−1 AP and −1 HP at its next 2 turns, min 1). Toxin and Toxic share one stack counter. |
| Beguiled (Salazzle) | Cannot target Salazzle, −2 ATK for 1 round; must attack an ally if able (Pheromone Mist only). |
| Entangled (Spinarak) | Cannot change phase or retreat; removed if the host moves. |
| Overheated (Thermal armor) | No source card creates it. Armor makes the host immune to Burned instead. |

## F. Systems already supported (no ruling needed)
Draw a support card (Blastoise), reveal opponent hand (Hoothoot), card mill (Spinarak, R-024): hand and deck exist in both modes.

## G. Batch A rulings — **approved 2026-10-28** (implemented as written)

Batch A cards play under these readings. Tell me to change any and I will adjust the definition and its test.

| ID | Card | Issue | Implemented reading |
|----|------|-------|--------------------|
| R-027 | Blaziken — Overheat Acceleration | "+2 Speed Phase"; "may move up to 2 Speed Phases" after a Kill | Speed Phase +2 = accelerate up to 2 phases (toward Phase 1) onto a free phase. After a Kill while Overheated this round, the Mech may shift up to 2 phases (either way, over an occupied phase) once, using the normal shift action. |
| R-028 | Charizard — Draconic Inferno | "increased by 1 for each Energy Point spent" | Base 2 damage to every enemy in range. You may spend extra EP (up to 3, not more than you have left after the 3 EP cost) for +1 damage each. Extra EP is chosen when the ability is used; the solo AI spends the maximum, a human player gets 0 until the Phase 4 choice dialog exists. |
| R-029 | Charizard — Sky Reign Blitz | "+2 ATK and +2 HP while in the same Speed Phase as the target" | Move up to 2 phases forward. If an enemy shares the new phase: +2 ATK this round and heal 2 HP (to max). Once per round. |
| R-030 | Chien Pao, Talonflame | "lower AP than your ATK" is compared when? Frozen vs Burned | Compare the target's AP **before** the hit with the caster's current ATK. Frozen = cannot attack or use abilities; Burned = cannot attack (as printed). Both last the victim's next turn. Cryo armor is immune to Frozen, Thermal armor to Burned. |
| R-031 | Lugia | "ATK +2" and "shield is active" | Aero Blast = current ATK (after phase penalty and buffs) + 2, direct to HP. Tidal Shielding restores up to 4 AP (cap: the higher of printed AP and current AP), any overflow heals HP; the shield keeps the Mech immune to statuses until the end of the round. |
| R-032 | Heracross | "+1 SPEED"; backlash; self-KO | +1 Speed = accelerate 1 phase if a free phase exists. Backlash is 1 direct damage at the end of the round. If Heracross destroys itself (backlash or Scarab Shield Breaker) the opponent scores the normal 2 VP (+1 if it hosts a drone). |
| R-033 | Zangoose | "any enemy Mech regardless of Speed Phase"; "additional damage" | Feral Claw Rage: standard attacks **and** abilities reach any phase this round. Rivalry Surge: damage = Zangoose's current ATK + total SP of all friendly BEAST Mechs in play (itself included), then Zangoose loses 2 SP (min 0). Once per round. |
| R-034 | Decidueye | ATK passive timing; Frontline protection | +1 ATK is calculated when it attacks, counting enemy Mechs that have made a standard attack this round. The Frontline protection from "Phase 0 and lower" has no effect on a board that starts at Phase 1, so it is listed as not simulated. Greninja (R-007) is hidden unless it has attacked this round (standard attack or damaging ability). |

Known limits (not rulings): the solo AI only uses damaging abilities for now; no choice dialog yet, so Chien Pao and Talonflame default to moving toward Phase 1 and Blaziken/Charizard to the farthest free phase (use the normal Shift button to adjust afterwards).

## H. Batch B rulings — **approved 2026-10-28** (implemented as written)

| ID | Card | Issue | Implemented reading |
|----|------|-------|--------------------|
| R-035 | Articuno | "Speed Phase reduced by 1 for 3 rounds"; Frozen "Armor reduced to 0"; "up to 2 targets" | Eternal Ice Blizzard (cost 4, R-002): 5 damage to up to 2 Mechs in Articuno's phase, each pushed back 1 phase if the lane behind is free, then **Slowed for 3 of their turns** (they cannot accelerate by their own choice; forced moves still work). Absolute Zero Flurry (cost 1, R-001a): Frozen hides the Mech's AP (counts as 0) for its next turn; AP comes back afterwards. A Cryo-armored Mech is immune to both. If you pick one target the second-weakest legal target is added automatically (a target-picking dialog comes in Phase 4). |
| R-036 | Beedrill | Toxin tokens; "redeploy during your next turn's Setup Phase" | Toxin tokens last 3 turns of the victim (refreshing); they only matter for Twin-Stinger's +3 damage and for cleansing. Each hit counts separately. Rear-Barb Strike needs a target in an adjacent (not same) phase. Beedrill returns to your hand as its printed card (stats reset, armor and drone lost) and redeploys for **0 Scrap any time later**, not only next turn. |
| R-037 | Drapion | Toxic vs Toxin; "lower Speed Phase than the target" | Toxic is its own status (supersedes the "one shared counter" note in section E): -1 AP and -1 HP at the start of the victim's next 2 turns, never below 1. Ambush from the Abyss: targets an enemy in a **higher-numbered phase** within 2; Drapion steps 1 phase toward it only if it is not already adjacent, then makes a free ATK attack; a kill gives +1 Scrap. |
| R-038 | Glaceon | Barrier trigger and "while the Barrier is active" | Reactive, automatic (Q2): whenever Glaceon is damaged it spends up to 2 EP (never more than the damage) to cut that damage by 1 per EP. It is immune to statuses while it has at least 1 EP. Poison, corrosion and zone damage do not trigger it. |
| R-039 | Milotic | "skip its next Attack Phase"; "reduce its SP to 0 for 2 turns" | Hypnotic Majesty: the target is Dazed (cannot attack on its next turn, may still use abilities) and Drained (counts as 0 SP for SP-based abilities) for 2 turns; a target already at 0 SP loses 1 AP instead. Chrono-Cleanse removes every status and ATK penalty from Milotic and friendly Mechs within 1 phase (itself included); Milotic's next ability costs 1 less. |
| R-040 | Umbreon | "+1 AP per enemy"; "higher Speed Phase" | The bonus AP is a buffer that soaks damage before real AP and is not lost afterwards. "Higher Speed Phase" = a higher phase number (further back). Umbreon is hidden from such attackers and abilities while its AP plus the bonus is 3 or more. Shadow Bind: Bound for the victim's next turn: no moves and no abilities (it may still attack). |
| R-041 | Salazzle | Beguiled; "must attack one of its own allies if able" | Beguiled: -2 ATK and cannot target Salazzle for the victim's next turn. Only Pheromone Mist also forces standard attacks onto an ally when one is in reach (solo redirects automatically); Corrosive Harem Beguiles enemies within 1 phase without that rule and puts Corrosion (1 damage per stack at the start of its turns, ignores armor, 2 turns, can kill) on every enemy. Hydro armor is immune to Corrosion. Killing a friendly Mech by friendly fire scores for the opponent. |
| R-042 | Goodra (extends R-006) | Coating trigger and the zone | Slime Coating reacts automatically (2 EP) when Goodra or a friendly Mech within 1 phase is damaged: the next 2 hits on that Mech are reduced by 1 and each attacker gets 1 Corrosion stack for 2 turns. The hit that triggers it is not reduced, and a coating spent by a hit is only renewed by a later hit. Toxic Deluge (once per round) puts a zone on an adjacent phase lane (default: the one holding most enemies); any Mech, friendly or enemy, entering it or ending its turn in it takes 2 direct damage; it lasts 2 rounds. |

Known limits: Spinarak and similar drone abilities are still Batch D-era; the solo AI uses Batch B abilities only when they deal damage or apply a status; choosing a target phase or a second target still waits for the Phase 4 dialogs.

## I. Batch C rulings — **approved 2026-10-28** (implemented as written)

Reactions fire automatically (Q2) and only on attacks and abilities from enemy Mechs; poison, corrosion and zone damage never trigger them. "Once per round/turn" is counted per Mech; "per turn" means per player turn.

| ID | Card | Issue | Implemented reading |
|----|------|-------|--------------------|
| R-043 | Absol | "shifts down one Speed Phase"; "nullifying the attack based on its original Targeting Range"; "never surprised by a higher-Phase attack" | Once per turn, when an enemy attack would get through Absol's AP to its HP, Absol first moves 1 phase toward Phase 1 (if that lane is free). If the attacker can no longer reach it with that attack's range (standard attacks: 1, Aerial and Noivern: any, abilities: their own range) the attack does nothing. The "never surprised" line is flavor. Unavoidable Disaster: any enemy, 4 direct damage; from Phase 1 one extra standard attack; cannot be used two rounds in a row. |
| R-044 | Dragonite | "within your Speed Phase"; "friendly or enemy" | "Within your Speed Phase" = within Dragonite's targeting range (same or adjacent phase; only one friendly Mech can share a phase, so same-phase alone would never trigger). It takes attacks aimed at **friendly** Mechs there (auto-trigger would otherwise shield enemies from your own attacks) for 2 EP, using its own AP/HP, and gains 2 Scrap. Draconic Acceleration moves to any free phase 1-5 (R-005) and stays there: shifts are free in this game, so the "remainder of the round" limit adds nothing. |
| R-045 | Gardevoir | Pull when the lane is taken; "+2 AP" duration; "same Speed Phase" allies | Black Hole Creation moves the target to Gardevoir's phase; an enemy already standing there swaps into the target's old lane. Guardian Presence: only one friendly Mech can share a phase, so it affects Gardevoir itself. +2 AP is temporary (removed at round end, max 10); until the round ends enemy **abilities** cannot reduce its HP below 1 (standard attacks can). |
| R-046 | Jolteon | "direct attack"; "Accelerate by 1 Phase" | Conductive Fur: any enemy attack or ability that targets Jolteon costs the attacker 1 AP; forced deceleration (e.g. Articuno's push) is ignored. Volt-Charge Dash: accelerate 1 if a free lane exists, and extend attack and ability reach to 2 phases for the round either way. |
| R-047 | Manectric | "would take Armor Point damage ... instead" | Auto-trigger once per round for 4 EP: the part of the hit that would have gone into Manectric's AP is negated (AP untouched, any excess goes to HP) and the attacker takes 3 damage (armor applies). Thunderbolt Surge: 7 damage ignoring up to 4 AP; if Manectric has not moved this round (shift or ability) it jumps to Phase 1 when that lane is free. The "until the end of next round" duration is not tracked. |
| R-048 | Pikachu | Zone and counter | Counter: 2 direct damage back at an attacker for 2 EP, once per turn. Overcharge Storm: pick any phase lane (default: the one with most enemies); for this round and the next, non-Lightning Mechs (both sides) take 1 damage when they enter it or start their turn in it; Pikachu accelerates 1 phase if a lane is free. |
| R-049 | Typhlosion (extends R-015, R-016) | "cannot attack for one turn"; "SpPh becomes Phase 5" | Rage Peak (3 EP, once per turn) deals 4 direct damage back. Cinderblast Explosion deals ATK+4 to one target, then Typhlosion moves to Phase 5 if that lane is free and is Dazed for this turn and its next one. |
| R-050 | Tyranitar | "[4] and [5]" brackets; "unpreventable"; "used once per Round" | Mountain Smash: only enemies in Phase 4 or 5 (from any distance). ATK damage, then 4 more that bypasses AP and every reaction; a survivor left with fewer than 4 HP is destroyed and you gain 2 Scrap. Ramrock Armor: once per round, 3 EP, only against attackers in Phase 1-3: the AP part of the hit is prevented. |
| R-051 | Lycanroc | "attack" for Midnight Pounce; "once per round" | Midnight Pounce (only from Phase 1 or 2): ATK damage to an enemy within 2 phases, then +4 ATK for the round. Steadfast Hunter: once per round, 2 EP, a hit of 2 or more is reduced by 1, Lycanroc gains 1 AP and one extra standard attack. |
| R-052 | Torterra | "Gain 4 Armor Points"; Scrap condition; moves | Forest Guard: +4 AP (max 10), +2 HP if you hold 2+ Scrap. Herd Migration: up to 2 other friendly Plant Mechs (any range) each step 1 phase toward Phase 1 (or the other way if that is the only free lane); +1 Scrap for each that actually moved. If you pick one the other is added automatically. |

Also changed: solo mode's standard attacks now go through the shared damage pipeline, so reactions (Glaceon, Goodra, Pikachu...) fire in solo too. In the base-combat PvP tests the cards are stripped to plain stat blocks because several cards now react to hits.

## J. Batch D rulings — **approved 2026-10-28** (implemented as written)

New in this batch: a choice dialog (solo and PvP) asks for extra EP (Charizard), overdrive (Blastoise), the form (Deoxys) and a destination or lane (Chien Pao, Talonflame, Blaziken, Dragonite, Goodra, Pikachu, Skarmory...), so the "defaults until Phase 4" limits from earlier batches are gone.

| ID | Card | Issue | Implemented reading |
|----|------|-------|--------------------|
| R-053 | Blastoise | Flanking phases; Drenched; Overdrive; "draws a support card"; "unblockable" | Barrage: 4 to the primary, 2 to every enemy in a phase next to the primary's. **Drenched** uses the rulebook (supersedes the placeholder in section E): the primary's EP is halved (rounded down), it is pushed back 1 phase if that lane is free, and loses any bonus attacks; Hydro armor is immune. Overdrive (+2 EP, once) repeats the primary's 4 damage. Aqua-Shell: +4 AP (max 10), draws the top card of your deck (there are no separate support cards), and while it has AP its standard and ATK-based attacks deal +1. When its AP hits 0 the effect ends and it deals 2 direct, reaction-proof damage to the attacker (or the weakest enemy in reach). |
| R-054 | Deoxys | Forms and DNA | DNA Overcharge: +2 ATK, everything it deals to enemy AP and HP is doubled this round; at the round's end it loses 3 AP and takes 3 direct damage (it can destroy itself; the opponent scores). Quantum Reconstruction: a one-time, permanent form (HP changes move max HP too, HP never below 1; SpPh ±2 = accelerate or decelerate up to 2 phases if lanes are free). |
| R-055 | Empoleon | "new Speed Phase"; "adjacent or lower" | Aqua Accel Slice needs an enemy in the lane ahead and a free lane: it steps forward, then hits that enemy for 3. Steel Surge Emblem: any enemy up to one phase behind Empoleon or in front of it ("adjacent or lower" read as phase number ≤ Empoleon's +1): +2 AP and 3 damage. |
| R-056 | Hitmonchan, Hitmonlee | Abilities that modify "an Attack" | Pulse Punch Blitz (2 EP, up to 2 targets) and Stretch Strike (2 EP, +1 ATK, reach 2) **replace** the Mech's standard attack for that phase (once per round). Undispleted Fist (restore 2 AP) and Hyper Kick (step to a free adjacent lane and make one more attack) trigger automatically after the Mech's own attack, cost 3 EP and work once per round. Hyper Kick's "different target" rule is not enforced. |
| R-057 | Ho-Oh | Aura and resurrection (extends R-008) | While Ho-Oh is on the field, other allied Aerial Mechs cannot gain negative statuses; Ho-Oh heals 1 HP at the start of your turn. Rainbow Wing Overdrive: every ally gains +1 ATK and steps 1 phase forward if free (front first), and each of them (Ho-Oh too) survives one lethal blow at 1 HP this round, once per Mech. |
| R-058 | Infernape (supersedes R-009) | Fist Flame Barrage; Blaze of Glory | Barrage replaces the standard attack: every enemy in reach takes base ATK − 2, ignoring AP ("base" includes the rage bonus). While HP is 3 or less: +3 ATK and all abilities cost 1 less, recalculated as HP changes. |
| R-059 | Leafeon (extends R-004) | Timing of both abilities | Solar Regeneration runs by itself at the start of your turn when affordable and below 9 HP: pay 4 EP, heal 2 (up to 9 total). Eco-Blade Amplifier: the next standard attack this round deals +1 unblockable damage, and +3 ATK if Leafeon has exactly 0 AP. |
| R-060 | Sandslash | Burrow, "adjacent square", "same Speed Phase" | Dig & Spike Trap needs fewer Mechs than your opponent and Phase 5 free: it moves to Phase 5 and cannot be targeted. At the start of your next turn it returns to its old lane (or the nearest free one) and makes a free standard attack at +2 ATK against the weakest enemy in reach. Crushing Claw: ATK +3; if that destroys the target's armor (it had some, now 0) it makes one more standard attack on another enemy in reach (a lane only holds one enemy, so "same Speed Phase" is read as "in reach"). |
| R-061 | Skarmory (extends R-012) | "lower Speed Phase"; "two different enemy Mechs in that Phase" | Steel Wing replaces the standard attack against an enemy in a lower-numbered phase (nearer Phase 1): ATK +2, +1 direct damage if its armor is destroyed; once per round. Spikes Sweep: step to a free adjacent lane (your choice), then 3 damage and -1 AP to up to 2 different enemies within reach of the new lane. |

Known limits: Pulse Punch, Hyper Kick and similar "when this Mech attacks" effects are separate abilities rather than modifiers on every attack; the solo AI still only uses damaging or status abilities.

## K. Drone and armor rulings — **proposed, implemented as written, awaiting your approval**

All 13 drones and 3 armors are in the PvP market at their printed SP cost (the 9 missing drones were added; the bundle's "Arctic" drone is now Glalie, R-018). Drone effects are checked against the verified text in a test. Solo mode has no market, so it has no drones or armor to simulate. A drone's passive effects run as extra passives of its host Mech; drones with an active ability add extra ability buttons (slots 3 and 4) that do not use the one-ability-per-phase limit. A host holds one drone and one armor. Destroying a host takes its drone with it (the +1 VP rule is unchanged).

| ID | Card | Issue | Implemented reading |
|----|------|-------|--------------------|
| R-062 | Aipom (extends R-017) | "Equipment cards from your discard pile"; "activate an Equipment's effect an additional time" | Armor goes to your equipment discard when its host is destroyed. Attaching Aipom re-equips the latest one for free (one armor per Mech, so "up to two" is at most one; class bonus applies). Armor has no activatable effect, so Tail-Hand Repair does nothing yet and is flagged as partly simulated. |
| R-063 | Glalie | "While the host Mech has Armor"; "first 1 damage" | On attach: +2 AP, +1 more if the host wears armor then. +1 EP at the start of each of your turns. It prevents 1 damage from the first hit each round. |
| R-064 | Celebi (extends R-019) | A Mini Mech with its own HP | When its host is destroyed, Celebi returns to you and can be attached again for free (+2 HP to the new host). Nature's Restoration: once per game, heal 2 an ally or the host within 2 phases; a Plant Mech also loses one negative status. |
| R-065 | Diglett | Terrain choice; "Resolution Phase" "Economy Step" (R-020) | Earth hosts gain 1 AP when they attack, once per round (the "+1 damage to the target" option is not offered). Seismic Burrow: once per game, move 1 phase toward Phase 1; standard attacks cannot target the host until the round ends (abilities still can). |
| R-066 | Flaaffy | Temporary AP; "Economy Step" | 2 temporary AP when attached (removed at round end). At the start of your turn, if the host has 1 EP it pays it and its attacks and abilities deal +1 direct damage that round. |
| R-067 | Hoothoot | Hand reveal | +1 EP at the end of a round in which the host did not attack. On the host's first attack each round the names of up to 2 cards in the opponent's hand are shown in the log; each gives +1 ATK for that attack. |
| R-068 | Raboot | "+1 Speed Phase" with no trigger | Quick Steps is an active ability (once per round): accelerate 1 phase if a lane is free and +1 ATK. Team Spirit: when the host takes damage, +2 temporary AP once per round. |
| R-069 | Reuniclus | "first attack in the round" | At the start of your turn the host gets +1 ATK and +1 temporary AP for the round. Harmonious Barrier: once per game an attack that hits the host does 2 less damage. |
| R-070 | Spinarak (extends R-024) | Entanglement; "top card of their deck" | After the host's first attack of the game the target is Entangled for 3 of its turns (no moving); the token is removed as soon as the host moves. When the host is attacked (once per round) the opponent discards the top card of their deck: the attack misses and the host cannot be targeted for the rest of the round. |
| R-071 | Squirtle | "same zone"; "accelerates into" | Hydro-Aura covers the host and allied Aqua Mechs within 1 phase of it: +2 temporary AP before an enemy hit (+1 EP if at full HP), once per round. Hydrant Stream: when an enemy Mech moves into the host's phase its ATK is reduced by 1 for the round (once per round). |
| R-072 | Zubat | Existing engine rule; Sonic Confusion | The extra 1 AP removal on the host's attack (once per round) now lives in the drone definition. Sonic Confusion: once per game, pick an enemy within range and one Mech it can reach: its next attack must go there, even onto its own ally. |
| R-073 | Cryo and Hydro armor | Which attackers are blocked | Immunities are limited to the classes the card names: Cryo stops Frozen and Slowed from Arctic Mechs; Hydro stops Corrosion, Toxic, Toxin and Drenched from Aqua and Toxic Mechs (Aqua damage to the host stays 0, R-026). Thermal stops Overheated and Burned from anyone and halves Pyro and Lightning damage. Earlier tests that assumed blanket immunity were updated. Cryo's "+2 AP in cold Zone cards" is not simulated. |

Known limits: no Zone cards exist, so zone-dependent drone and armor text stays unsimulated; Aipom's second ability is a placeholder; the solo game has no way to buy drones.
