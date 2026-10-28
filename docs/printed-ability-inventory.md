> **SUPERSEDED (2026-10-28).** This OCR draft is kept for history only. Use [cards/verified-card-text.md](cards/verified-card-text.md) and [cards/rulings-log.md](cards/rulings-log.md).

# Printed card ability inventory

This inventory is an unverified OCR draft from the bundled card images. OCR can omit names, costs, conditions, and words. It is not a rules reference and must be checked against the original image before implementation. Alternate artwork is excluded pending comparison with its playable card.

Cards inventoried: 56.

## Current implementation

Breloom has shared effect resolution used by solo and PvP; its existing targeting and phase rules remain in their respective game modes. All other cards require individual verification and implementation.

## Absol

Source: `dist/assets/cards/mechs/absol.png`

```text
Passive: Absol can never be surprised by a higher-Phase attack. Once’
per turn, if an attack of any kind would reduce Absol's HP, this Mech
immediately shifts down onexSpeed Phase (to a minimum of Phase 1)
before damage is calculated, potentially nullifying the attack based

on its original Targeting Range.

UNAVOIDABLE DISASTER =

Active (Costs 4 EP): Target 1 enemy Mech on the battlefield, regardless of Speed
Phase. Deal 4 damage to that target's HP directly, ignoring Armor. If this Mech is at
Phase 1. lft may attack an additional lime this round, targeting any Mech within 1 Speed
Phase of itself (even if already attacked by another Mech). This additional attack deals
its standard ATK damage. This ability cannot be used in consecutive rounds.
```

## Articuno

Source: `dist/assets/cards/mechs/articuno.png`

```text
phase as Articuno for 1 round. While frozen, targeted mechs cannot |}

\EP 4 are i EP to freeze up up to 2 target mechs in the same speed -
N: \_attack, and their Armor Points are reduced to 0 for that round. /,
ha is ue — —/4

(/A~ ETERNALICE BLIZZARD oe) \
S y Spend 3 EP to create a massive blizzard. ( Choose up to 2 \
NS

target mechs in your current Speed Phase. Deal 5 damage to each. |
Affected mechs have their Speed Phase reduced by 1 for 3 ny 4

7 ‘

dy A legeten avian mech that controls the frost with its Th wings. When it flies, it is said that deep snow is sure to fall. J
```

## Beedrill

Source: `dist/assets/cards/mechs/beedrill.jpg`

```text
\
Deals 2 hits of ATK damage. For each hit, the target Mech gains 1 Toxin Token,
If the target has 3 or more Toxin Tokens, this ability deals an additional 3 damage!

TOXIC REAR-BARB STRIKE

Target 1 Mech in a Speed Phase adjacent to this Mech. Deals double
ATK damage and applies 3 Toxin Tokens. Remove this Mech from the
Battlefield and redeploy it during your next turn’s Setup Phase.
```

## Blastoise

Source: `dist/assets/cards/mechs/blastoise.jpeg`

```text
—————————

————

——
MECH CLASS @
N AQUA _ (6)

ep) n) Deal 4 ATK damage to a primary target, and 2 ATK damage
.e to each enemy in its flanking speed phases. The primary |
me target is afflicted with the DRENCHED status condition. }
Overdrive: Can repeat the primary target damage for +2 EP. p)
\ = SS
ABILITY 2: AQUA-SHELL FORTRESS & CANNON SYNERGY )
EP) (Action) This Mech gains +4 AP and draws a support card. Whiie this Mech |
= has AP, all attacks it makes deal +1 damage. IF this Mech loses all AP, remove
this effect and it deals 2 unblockable damage to one enemy within Range.

\\Z Pape pnp ya papa Rg ROAR le pel
77 *\\ ABILITY 1: HYDRO-SONIC PRESSURIZED BARRAGE & DRENCH PROTOCOL}
```

## Blaziken

Source: `dist/assets/cards/mechs/blaziken.png`

```text
\(BLAZIKEN #3 @)

3) BLAZING COMBAT
EP

Deal 2 damage to each enemy within range. If this mech |
has 3 or more Armor Points, this attack gains +2 ATK | |
and ignores 1 Armor Point from each target. (Cost: 3 EP) /y

/ 5 OVERHEAT ACCELERATION |

EP This mech gains +2 Speed Phase and +2 ATK until the end if
of the round. If this mech defeats an enemy, it may move |
\___up to 2 Speed Phases. (Cost: 5 EP) Va
> —_ , =~ _ NX |
```

## Breloom

Source: `dist/assets/cards/mechs/breloom.jpg`

```text
Deal 2 ATK damage to the target. If the target is within
1 Speed Phase of this mech, reduce its ATK by 1 until
the end of the round.

Deal 4 ATK damage to the target. If this attack defeats
the target, restore 2 HP to this mech.

gD PHASE ny

QO 8
Se
```

## Charizard

Source: `dist/assets/cards/mechs/charizard.jpeg`

```text
i (3 DRACONIC INFERNO __

has at least 1 Energy Point, the damage dealt is increased

: by 1 for each Energy Point spent. (Cost: 3 EP) , !
(i

Once per turn, you may move this mech up to 2 Speed Phases
forward. While in the same Speed Phase as the target, this mech
gains +2 ATK and +2 HP. (Cost: 6 EP)
```

## Chien Pao

Source: `dist/assets/cards/mechs/chien-pao.jpg`

```text
MECH CLASS
\ ARCTIC

1) y AVALANCHE LEAP
( EP Once per round, Chien Pao may change its Speed Phase by 1 (up or

down). If this ability i is used to move to Phase 1, it gains +2 ATK for
this round.

—_ — = = ~ =
l( 3) SNOWSTORM AMBUSH
i\ EP Deal 5 damage to target Mech within your current Speed

Phase range. If the target has lower AP than your ATK,
Ke it becomes ‘Frozen’ (cannot attack next round).
```

## Decidueye

Source: `dist/assets/cards/mechs/decidueye.png`

```text
Z,
|

YES

E

(DECIDU

SS ——$—<—— 1 “
HADOW ARCHER) ~—— WO

issive: This Mech gains +1 ATK for each enemy Mech I
that has attacked already until the end of the round.

| . While the Mech is in the Frontline (Phase 1), it cannot be
targeted by attacks from Mechs that are in a faster y)
) N LN Speed Phase (Phase 0 and lower). y Y V
~~ os ——————— ee 7 hip
— —\ = =
LONG RANGE SHOT ~—_ 7 | ,

Vf <=
Qe”
Ne, Active: Choose 1 enemy Mech within 3 Speed Phases
Y and deal 2 ATK damage. This attack ignores enemy Armor," _77-
```

## Deoxys

Source: `dist/assets/cards/mechs/deoxys.jpg`

```text
(DEOXYS{ \ case @)

COSMIC

(4 Gg ) DNA | ‘OVERCHARGE — = \

\ EP / Consume 5 EP to gain DNA OVERCHARGE for this round. While DNA OVERCHARGE is

) active, add +2 ATK, and all damage from this mech to enemy Armor and HP is doubled.
At the end of the round, take 3 AP and 3 HP damage as the DNA destabilizes.

pa ——_ = — Se =<

VA 5 \/ QUANTUM RECONSTRUCTION - ;

Choose and immediately gain one of the following forms.

NEEY (i ATTACK FORM 6 SPEED FORM
+4HP +4 AP +5 ATK +1 EP v_/) +2SpPh
-2ATK -2 SpPh -1HP -1 AP -3SP (+2 ATK)

-2HP -2 AP

FE = =
= = = =—
```

## Dragonite

Source: `dist/assets/cards/mechs/dragonite.jpg`

```text
| @ | OCEANIC RESCUE BEACON _
EP /‘ When a friendly or enemy Mech within your Speed Phase is
attacked, you may choose to take the damage for that Mech instead,
using your Armor Points. Gain 2 Scrap Points if successful.

(3) DRACONIC ACCELERATION

\ EP 2! Once per round, you may pay 3 Energy Points to change
this Mech's Speed Phase to any other Phase (0 to 5) for the
remainder of the round.

IN
oul Mere
JN ii
```

## Drapion

Source: `dist/assets/cards/mechs/drapion.jpeg`

```text
POISONED STRIKE ~~

Deals damage to the target and applies a Toxic effect.
The target loses 1 Armor and 1 Heart Point.at the start of
its next 2 turns (cannot reduce below 1).

AMBUSH FROM THE ABYSS gm ||
If this mech is in a lower Speed Phase than the target, 4 =
/ it canmove 1 Speed Phase and immediately make an attack. ( ge
\ If the attack defeats the target, gain 1 Scrap Point.
```

## Empoleon

Source: `dist/assets/cards/mechs/empoleon.jpg`

```text
G X eo a’ =O)

EMPOLEON se

ABILITY 1: ™ ze
@ ‘AQUA ACCEL SLICE
— (Action) Spend 2 EP. Accelerate Empoleon by 1 Speed

Phase, Deal 3 ATK damage to an enemy unit in your new |

| —"_Sreed Phase.
: /

st i =
STEEL SURGE EMBLEM
eee) Spend 3 EP. Restore 2 AP to Empoleon and deal

K damage to an enemy unit in an adjacent or lower
sae Phase.
```

## Gardevoir

Source: `dist/assets/cards/mechs/gardevoir.jpeg`

```text
MECH CLASS

COSMIC.

BLACK HOLE CREATION

Spend 2 EP to pull any target enemy Mech into Gardevoir's
current Speed HUES and deal 2 ATK damage, bypassing AP.

| GUARDIAN PRESENCE
Until the end of the round, this Mech and all allied Mechs TWN

within the same Speed Phase gain +2 AP and cannot be
lowered below 1 HP by enemy abilities.
```

## Glaceon

Source: `dist/assets/cards/mechs/glaceon.jpg`

```text
SUB-ZERO PRECISION LANCE

Activate: Deals 4 direct damage to an opposing Mech. Target is then—~ |
Frozen for 1 turn.

2) FROST-GUARD BARRIER

ep /! Activate: When this Mech takes damage, you may spend up to 2 Energy:
Points to reduce the incoming damage by 1 per point spent (max reduction
2). This unit is immune to all status conditions while the Barrier is active.

5 NN
guts MONT yp,
```

## Goodra

Source: `dist/assets/cards/mechs/goodra.jpg`

```text
MECH CLASS
DRACONIC

———e
on
[ SLIME COATING - Active Ability =|
* When Goodra or an adjacent friendly Mech takes damage, you may pay ff
2 Energy Points. For the next two attacks, reduce all damage taken by
1, and the attacker receives 1 stack of the Corrosion status effect. -

\) TOXIC DELUGE - Active Baitity

Once per round, you may pay 3 Energy Points to place a a Toxic Zone~
token in an adjacent square. Any Mech entering or ending its turn in a
__square with this taken takes 2 ENS damage (ignores Armor).

ZS PONT Heys eps PONT ME,
```

## Greninja

Source: `dist/assets/cards/mechs/greninja.jpg`

```text
g P “ g |

(1) ABILITY 1 (ATTACK): ‘HIDDEN SENSES’ (EP Cost: 1 EP) ]

\EP ) (Continuous) Greninja can target mechs in any Speed Phase.
Greninja cannot be targeted by Mechs that have not attacked it
K. during the current tum. 2?

| >) ABILITY 2 (ATTACK): ‘COMPRESSED WATER SHURIKEN’ (EP Cost 3)
\ ep J Deal ATK +2 damage to a target Mech in your range. If the target has

\ 0 Armor Points, deal 2 additional damage directly to Heart Points. 2
```

## Heracross

Source: `dist/assets/cards/mechs/heracross.jpg`

```text
- — _ SSS s }
| OVERCHARGE THRUST.)
“Spend 2 EP. Add +2 ATK and +1 SPEED for this round. Take 1 Heart Point
\ damage at the end of the round.

SCARAB SHIELD BREAKER

Spend 3 EP. Deal ATK damage equal to this mech’s current Heart
Point ye After damage is dealt, reduce this mech’s Heart Point
```

## Hitmonchan

Source: `dist/assets/cards/mechs/hitmonchan.jpg`

```text
a sy, —————<—<—
HITMONCHAN \ “COMBAT

PULSE PUNCH BLITZ

Once per round, when this Mech performs an Attack, it car
target an additional enemy Mech within targeting range. Both
targets receive damage from the attack.

UNDISPLETED FIST

Once per round, after making a successful Attack, you may
immediately restore 2 of this Mech’s Armor Points.

POINT < POINT, POW 31 POINT, POINT,
Ce ME rey ro erg, cyt Mere, ME LONT Mere,

eat
```

## Hitmonlee

Source: `dist/assets/cards/mechs/hitmonlee.jpg`

```text
MECH CLASS
COMBAT

YPER KICK

Once per round, after m a successful attack, you may move
adjacent Speed Phase without using a Speed modification action. If you do, it may
perform an additional attack against a different target in its new Speed Phase.

STRETCH STRIKE

Once per round, when this Mech performs an Attack, you may increase its

Attack Points (ATK) by 1. For this attack only, you may target an enemy Mech that is
one Speed Phase further away than your normal targeting range.

POW INT POINT POINT, POINT,
cS MeFe, OREN Mere, {ok Mere, eset Mere er, Mere

(5)
```

## Ho Oh

Source: `dist/assets/cards/mechs/ho-oh.jpg`

```text
_REGENERATIVE PLUMAGE

This Mech restores 1 Heart Point at the start of each of your turns. As long as this
Mech remains on the field, all other allied AERIAL-class Mechs are unaffected by
negative status effects,

RAINBOW WING OVERDRIVE

Allallied Mechs gain +1 ATK and +1 SpPh this round. If any allied Mech
(including Hi si is not placed in the Scrap Pile and instead has its
P se
```

## Infernape

Source: `dist/assets/cards/mechs/infernape.jpg`

```text
(INFERNAPE 7

\ EP J

WwW

_ —_§_—, )
ay 3 Energy Points to change this Mech’s next attack to target all enemy Mechs.
within its Targeting Range (current Speed Phase, plus one stage above and eo
Each targeted Mech takes this Mech’s base ATK -2. This damage ignores AP.

— ——=—_ =

¥BLAZEOFGLORY(RAGE) _ —

If this Mech has 3 or less HP, its base ATK is permanently increased by —
+3, and all abilities require 1 less EP to activate. This bonus is removed if |
HP goes above 3. = SS
```

## Jolteon

Source: `dist/assets/cards/mechs/jolteon.jpeg`

```text
; ech is immune to forced Deceleration.
When this Mech is targeted! by a direct attack, deal | AP
_ damage back to the attackerjas recoiling electricity.

lf ) )/ VOLT-CHARGE DASH
\\ 4 Pay 2 EP: Accelerate this Mech ty 1 Phase. This Mech

}
hases for this roundionly. |

ane may target units within 2 Speed
```

## Leafeon

Source: `dist/assets/cards/mechs/leafeon.jpg`

```text
\) eS 7
S ty

[SOLAR REGENERATION

While in sunny conditions, you may pay 4 Energy Points at the ——.

start of your turn. If paid, heal 2 Heart Points.
This ability can heal above maximum HP (up to 9 total HP).

7 ECO-BLADE AMPLIFIER

EP JO Pay 2 Energy Points. For the remainder of this round, this Mech's next.
attack inflicts 1 unblockable damage to the opponent's Heart Points
and increases its Attack value by 3 if it has exactly 0 Armor Points.
```

## Lugia

Source: `dist/assets/cards/mechs/lugia.jpg`

```text
AERO BLAST

Spend 3 EP. Deal ATK +2 damage. This attack ignores all Armor Points and
hits Heart Points directly. If this mech is in Speed Phase 1, it may attack an
additional time this round.

TIDAL SHIELDING

Spend 2 EP. Instantly restore up to 4 Almor Points. If Armor is full,
apply this tO Healt Fonts instead. While this shield is active, the mech is
9 status effe
```

## Lycanroc

Source: `dist/assets/cards/mechs/lycanroc.jpeg`

```text
X MECH CLASS

eS
\

MIDNIGHT POUNCE
= ae e
If this Mech is in Speed Phase 1 or 2, it can target

any enemy Mech within 2 Speed Phases (instead of 1).
After the attack, this Mech gains +4 ATK.

STEADFAST HUNTER

When this Mech takes damage, you may reduce the damage
_/ZY by 1 (minimum 1). If you do, this Mech gains +1 AP and
z can make 1 additional attack this round (once per round).
```

## Manectric

Source: `dist/assets/cards/mechs/manectric.jpg`

```text
MECH CLASS (74
LIGHTNING (47 )

STATIC DISCHARGE

Cif this Mech would take Armor Point damage, you may instead pay——|
4 EP to deal 3 ATK damage to the attacking Mech. This effect triggers
only once per round.

THUNDERBOLT SURGE

Pay 3 Energy Points to choose an enemy Mech in targeting range. This
attack ignores up to 4 Armor Points and deals 7 ATK. If this Mech has not moved
this round, its Speed Phase is shifted to Phase 1 until the end of the next round.

«i POINT 8 PIN
ASSKPONT Meng, eC POT Here, «OB PONT Mey,

SSS

NX
```

## Milotic

Source: `dist/assets/cards/mechs/milotic.jpg`

```text
f HYPNOTIC MAJESTY
ae) EP) Choose an opposing Mech within Targetabl je Range. That Mech.

must skip its next Attack Phase and reduce its SP to 0 for 2 turns. If it
already has 0 SP it takes 1 point of Armor damage. .

) 4 CHRONO-CLEANSE
(2 EP) Cleanse all negative state modifiers and effect tokens from this
Mech and all friendly Mechs within Targetable Range. This Mech's next
ability cost is reduced by 1 EP. This action cannot be prevented.
```

## Noivern

Source: `dist/assets/cards/mechs/noivern.png`

```text
4

3) »)) SONIC: WAVE a a!)
“This Mech can target enemy Mechs within 2 Speed Phases |

of its current phase. Deal 3 ATK damage and, if the target q
is in the s same mejspeed Phase, it cé cannot attack next round. /

SKY ROOST

“Once per round, you may move this Mech to a different
Speed Phase. If you do, heal 2 HP and gain +2 ATK
until the end of the round.
```

## Pikachu

Source: `dist/assets/cards/mechs/pikachu.jpg`

```text
—____—E

crsr MuIGHTNING (

UNTER: If this mech is attacked, deal 2 djrect damage to the |}
attacker. This effect triggers after damage iS resolved. Can
; trigger or once per turn.
aN? ae RN (ACT . '
@ ) (OVERCHARGE STORM (ACTION) \
EF / Select target Zone. For the next round, all non-Lightning'lass Mechs
entering or starting their turn in that Zone take 1 dimage. This mech's SpPh
increases by 1 for the round. 4

]
q
```

## Salazzle

Source: `dist/assets/cards/mechs/salazzle.png`

```text
'SALAZZLE 4 CTE,

PHEROMONE | MIST ,
—/ Releases a gas that creates an irresistible illusion. Target enemy

1 must attack one of its own allies if able, and is Beguiled )
(cannot target Salazzle, -2 ATK) for 1 round. )

) CORROSIVE HAREM
J, Surrounds Salazzle with a cloud of highly corrosive, sweet-smelling toxins.

~ This must forces nearby enemies to be Beguiled, and can inflict Corrosion
(constant damage) on all enemy mechs, regardless of armor.

- a 4
~ pck LS AG F< bel CONS S cs A OSS POW OR EO». ced Phas
```

## Sandslash

Source: `dist/assets/cards/mechs/sandslash.jpg`

```text
MECH CLASS

(DIG & SPIKE TRAP

If you have fewer active Mechs than the ‘opponent, you may burrow to change this Mech’s’
Speed Phase to Phase 5. If you do, you cannot be targeted this round. In the next round, return to
your original Speed Phase and make a standard attack against an adjacent target that deals +2 ATK,

CRUSHING CLAW & RAPID SPIN

Spend 5 Energy Points to make a devastating sweeping claw attack against one
target, dealing full damage plus 3. If the target's Armor is destroyed, you may immediately
make another standard attack on an additional target in the same Speed Phase.

Le SeKEOWT Wey, iT POINT Hey, ORCOWT Here,

GX POINT POINT me eB PHASE We
‘ S RS pire, AE MeTey Top

N
```

## Skarmory

Source: `dist/assets/cards/mechs/skarmory.jpg`

```text
When attacking an enemy with a lower Speed Phase,
add +2 ATK for that attack. If the attack reduces Armor to 0, it inflicts 1
_ damage directly to Heart Points. This ability can be used once per turn.

SPIKES SWEEP

This Mech may move to an adjacent Speed Phase (higher or lower) and deal
3 damage to two different enemy Mechs in that Phase. For every Mech

within that Speed Phase, it takes 1 point of Armor damage from the spikes.
```

## Sylveon

Source: `dist/assets/cards/mechs/sylveon.jpg`

```text
MECH CLASS

TRANQUIL AURA
Once per round, this mech can emit a soothing wave. Reduce ——~
the ATK of all enemy Mech within Phase range by 3 until the
end of the turn. This ability cannot be countered.

) PIERCING FAIRY STRIKE y

Deals direct damage to Draconic Mechs. Sylveon’s Speed
Phase decrease by 1 and Armor Points decrease by 3.
```

## Talonflame

Source: `dist/assets/cards/mechs/talonflame.jpg`

```text
CF) Once per round, Talonflame may change its Speed Phase by 1 —

SKY STRIKE

(up or down). If this ability is used to move to Phase 1, it gains
+2 ATK for this round. y

=— 4

(7) BLAZING DIVE To ae

Phase range. If the target has lower AP than your ATK, |
it becomes ‘Burned’ (cannot attack next round). g
—

J deal 4 damage to target Mech within your current Speed pe |
```

## Torterra

Source: `dist/assets/cards/mechs/torterra.jpg`

```text
FOREST GUARD a ‘ »)
Gain 4 Armor Points. If you have 2 or =

more
Scrap Points, also gain 2 Heart Points.

up to 1 Speed Phase. Gain 1 Scrap Point for
each Mech moved.
```

## Typhlosion

Source: `dist/assets/cards/mechs/typhlosion.jpg`

```text
ABILITY 1 (DEFENSIVE): RAGE PEAK

When this mech takes damage, the attacker takes 2 direct HP,
double this effect. This ability can trigger once per turn.

ABILITY 2 (ATTACK): CINDERBLAST EXPLOSION

yA devastating, wide-area attack. Deals damage equal to ATK + 4
(total 13 damage) to one target. After use, this mech's SpPh
becomes Phase 5 and it cannot attack for one turn.
```

## Tyranitar

Source: `dist/assets/cards/mechs/tyranitar.jpg`

```text
MOUNTAIN SMASH (ATTACK)

Declare an Attack. If this attack hits, deal an additional [4]
unpreventable damage. If the target mech has fewer than [4] HP
remaining, destroy it immediately and gain [2] SP.

Can only target enemies within Speed Phase [4] and [5].

UNYIELDING RAMROCK ARMOR (DEFENSIVE)

“Activate when attacked. Prevent all AP damage from one attack.
This ability can be used once per Round. If the attacking mech has
a Speed Phase higher than [3], this ability cannot be used.

“at POINT i
Ky Je 6
```

## Umbreon

Source: `dist/assets/cards/mechs/umbreon.png`

```text
)

8) MgONLIT GUARD
Passive: This Mech gains +1 AP for each enemy Mech
within 1 Speed Phase. While this Mech has 3 or more AP,
it cannot be targeted by abilities or attacks from Mechs

~\ with a higher Speed Phase.

\f SHADOW BIND _

Active: Targets 1 enemy Mech within 1 Speed Phase.
That Mech cannot move or use abilities until the end of
this round. Costs 2 EP.
```

## Zangoose

Source: `dist/assets/cards/mechs/zangoose.jpg`

```text
ZANGOOSE BEAST

FERAL CLAW RAGE

Pay 3 EP. This Mech can target any enemy Mech, regardless of

Speed Phase positioning, for this round. Gain +1 ATK for this round.
If this Mech has 3 or fewer HP, gain +3 ATK instead.

RIVALRY SURGE

(Once per round) Pay 4 EP. Target an enemy Mech. This Mech deals

additional damage equal to the total combined SP of all friendly
BEAST Class Mechs currently in play. Reduce SP on this Mech by 2.

ZS PONT He
```

## Aipom Support Drone

Source: `dist/assets/cards/support/aipom-support-drone.jpeg`

```text
SUPPORT ABILITY 1: TIGHT-GRIP SALVAGE

When deploying this card, attach up to two
Equipment cards from your discard pile to this
card’s host Mech without paying their cost.

SUPPORT ABILITY 2: TAIL-HAND REPAIR

Once per round, when the host Mech attacks,
choose an attached Equipment card. That
Equipment’s effect may be activated an
additional time this turn.

( Total Cost: 4 SP
```

## Arctic Support Drone

Source: `dist/assets/cards/support/arctic-support-drone.jpg`

```text
-

‘SUPPORT ABILITY 1: ICE SHIELD

When this Support Drone is deployed, the host
Mech gains +2 AP. While the host Mech has
Armor, it gains an additional +1 AP.

SUPPORT ABILITY 2: FROST BOND —

While this Support Drone is attached to its host
Mech, the host Mech gains +1 EP at the start

of each of your turns. If the host Mech would be
damaged, this Support Drone can absorb the first
1 damage (prevent 1 point of damage).
```

## Celebi Support Mini Mech

Source: `dist/assets/cards/support/celebi-support-mini-mech.jpg`

```text
SUPPORT “SS
MINI MECH __.

SUPPORT ABILITY 1: TIMEWARP HEAL
i) Once per round, when this Mini Mech is
( a 3))) removed from the field (by any effect), you may
NF, return it to the field at the end of the turn with
+2 HP. (This does not count as a normal deployment.)

SUPPORT ABILITY 2: NATURE’S RESTORATION
Once per game, you may target 1 Mech (ally or
yourself) within 2 spaces. Remove up to 2 damage
counters and heal 2 HP. If the target is a Plant
Mech, also remove 1 negative status effect.

Total Cost: 3SP ©
```

## Diglett Support Drone

Source: `dist/assets/cards/support/diglett-support-drone.jpg`

```text
SUPPORT ABILITY 1: AREAL TERRAIN ADJUST
Once per round, when the host Mech attacks,
you may adjust the host’s battlefield terrain to
increase its Armor Points (AP) by 1 (max 10), or
increase the target’s damage taken by 1 Point.
This must be a ‘Class: Earth’ host Mech.

SUPPORT ABILITY 2: SEISMIC BURROW
Once per game, during the Resolution Phase,

you may decrease the host Mech’s Speed Phase
by 1 stage. While underground (indicated by

this ability’s use), the host Mech is untargetable
by standard attacks until the next

Economy Step.
e Total Cost:4 SP Gy
```

## Falinks Support Drone

Source: `dist/assets/cards/support/falinks-support-drone.png`

```text
CLASS:
COMBAT

PHALANX FORMATION

Once per turn, when this Support Drone is
attached to your Mech, you may give that Mech
+1 AP and +1 DEF until the end of the turn.

UNITED ASSAULT

When your host Mech attacks, if it is at full HP,
this Support Drone allows the host to deal

+1 additional damage. (This damage is applied
before damage reduction.)
```

## Flaaffy Support Drone

Source: `dist/assets/cards/support/flaaffy-support-drone.jpg`

```text
SUPPORT
MECH DRONE

SUPPORT ABILITY 1: THUNDERCLOUD SHIELD
Deploy Phase: When this Drone is first
deployed, the host Mech gains 2
temporary Armor Points (AP). These AP
are removed at the start of the Resolution
Phase.

SUPPORT ABILITY 2: OVERCHARGE BOOSTER
Economy Step: At the start of this step,
the host Mech may spend 1 Energy Point
(EP) to have its attacks deal +1
un-avoidable damage this round.

€ Total Cost:7 SP
```

## Flapple Support Drone

Source: `dist/assets/cards/support/flapple-support-drone.png`

```text
RIPENING AURA
Once per turn, when this Support Drone is
attached to its host Mech, the host gains +1 ATK
and +1 EP until the end of the turn.

DRAGON FRUIT BOOST

When this Support Drone is attached to its host
Mech, the host can use one additional Energy Point
(EP) to activate an ability each Ns
```

## Hoothoot Support Drone

Source: `dist/assets/cards/support/hoothoot-support-drone.jpeg`

```text
| caren es » 2
| caren DRONE “ |
OOTHOOT. ASS

SUPPORT ABILITY 1: CHRONO-RECALIBRATION

Once per round, during the Resolution
Phase, if the host Mech did not attack, it
may gain 1 Energy Point (EP).

SUPPORT ABILITY 2: ADVANCED KEEN EYE

Once per round, when the host Mech attacks,
you may reveal up to 2 unplayed cards

from the target opponent's hand. For each
Mech card revealed, the host Mech’s ATK is
increased by 1 for this attack.

C Cost: 2 SP
```

## Raboot Support Drone

Source: `dist/assets/cards/support/raboot-support-drone.png`

```text
| 4 SUPPORT
MECH DRONE

RABOOT

Y
Y
Y

UPPORT ABILITY 1: QUICK STEPS

Raboot’s high-speed movements and battle
instincts increase the host Mech’s agility,
granting +1 Speed Phase and +1 ATK until
the end of the round.

SUPPORT ABILITY 2: TEAM SPIRIT

Raboot’s loyal and determined nature boosts
the host Mech’s resolve. Once per round, when
the host Mech takes damage, it gains +2 AP
until the end of the round.
```

## Reuniclus Support Drone

Source: `dist/assets/cards/support/reuniclus-support-drone.jpg`

```text
SUPPORT
PREUNICLUS | DRONE

CLASS:
COSMIC

SUPPORT ABILITY 1: COSMIC NEXUS
Once per round, during the Resolution
Phase, you may increase the Host Mech’s ATK

and AP by +1 for the duration of its first attack
in the round.

SUPPORT ABILITY 2: HARMONIOUS BARRIER

Once per game, during the Resolution Phase,
when an attack hits the Host Mech, you may

| reduce the damage to its AP and HP by -2

K for that attack.

Total Cost: 7 SP
```

## Spinarak Support Drone

Source: `dist/assets/cards/support/spinarak-support-drone.jpeg`

```text
CLASS:
_— INSECT

~ SUPPORT ABILITY 1: ENTANGLING RESTRAINTS ==>

Once per game, during the Combat Phase, when your host
Mech attacks, you may attach an ‘Entanglement’ token to
the target opponent’s Mech. While Entangled, the
opponent's Mech cannot change speed phases and cannot
retreat. If the host Mech moves, this token is removed.

SUPPORT ABILITY 2: PHASING ARACHNO-CAMO

Once per round, when yor host Mech is targeted for an
attack, you may force the opponent to discard the top card of
their deck. If the discarded card is a Mech card, the

attack misses and the host Mech cannot be targeted

again this round.
```

## Squirtle Support Drone

Source: `dist/assets/cards/support/squirtle-support-drone.jpeg`

```text
MECH DRONE

SUPPORT ABILITY 1: HYDRO-AURA

Once per round, when an allied ‘Aqua’ class Mech on the
same zone is targeted by an attack, you may grant it +2
Armor Points (AP) before damage is calculated. If that allied
Mech is at full HP, it also gains 1 temporary Energy Point
(EP). (This ability can be used once per turn).

SUPPORT ABILITY 2: HYDRANT STREAM
» Once per round, when an enemy Mech accelerates into the same

phase as your host Mech, you may trigger this ability.
All enemy Mechs in that phase have their Attack Points a6

= (ATK) reduced by -1 for the remainder of the round.
S/S foct: § SP
```

## Zubat Support Drone

Source: `dist/assets/cards/support/zubat-support-drone.jpg`

```text
SUPPORT ABILITY 1: ECHOLOCATION VENOM

Once per round, when the host Mech
attacks, the target Mech’s Armor
Points (AP) are reduced by an
additional 1 Point.

SUPPORT ABILITY 2: SONIC CONFUSION

Once per game, during the Resolution
Phase, you may force an enemy Mech
in range to attack a different valid
target of your choice. This attack must
target the other Mech if possible.

OY Total Cost: 5 SP
```

## Ablative Thermal Armor

Source: `dist/assets/cards/equipment/ablative-thermal-armor.jpg`

```text
| EFFECT: Negates status conditions like ‘Overheated’ |}
| and reduces incoming ATK damage from Pyro and

| Lightning Mechs by half (rounded down). If this

Armor is given to a Pyro or Lightning Mech they will
gain 2x bonus armor.

Designed with heat-dissipating ceramic tiles and | s yea |
grounding cables to shrug off high-voltage i. dd
{ aus and plasma fire. Z ARMOR: +3 AP)
```

## Cryo Insulated Frost Armor

Source: `dist/assets/cards/equipment/cryo-insulated-frost-armor.jpg`

```text
| EFFECT: Prevents freezing or speed-reduction |
|| effects from Arctic Mechs. Grants +2 AP when |
| deployed in cold-themed Zone cards. If this
armor is given to a Arctic Mech it will gain i
2x bonus armor. =

Multi-layered aerogel lining that prevents _
intemal fluid freeze-ups.
```

## Hydro Sealed Pressurized Plating

Source: `dist/assets/cards/equipment/hydro-sealed-pressurized-plating.jpg`

```text
x.
Gr SEALED PRESSURIZED PLATING.
TAO / ANTI- sLOXIC}

! EFFECT: Prevents corrosive dani or speed
)\|!| penalties from Aqua and Toxic class attacks. Aqua
‘| attacks deal O damage to this armor. If this armor

is given to an Aqua or Toxic Mech they will gain
2x bonus armor.

bengoet with rubberized gaskets and f 6) 7X
ut if

positive-pressure internal seals that keep o|
fluids and chemical agents. Lis +3 | AP
```
