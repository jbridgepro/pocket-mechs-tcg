const assert=require('node:assert/strict');
const fs=require('fs'),path=require('path'),vm=require('vm');

const dist=path.join(__dirname,'../dist');
const Phase=require(dist+'/deploy-policy.js');
const Defs=require(dist+'/rules/card-defs.js');
const Status=require(dist+'/rules/status.js');
const Fx=require(dist+'/rules/effects.js');
const Abilities=require(dist+'/rules/abilities.js');
const {create,apply}=require(dist+'/pvp-engine.js');

// 1. Verify Abilities.score exists and matches score formula
assert.equal(typeof Abilities.score,'function','Abilities.score must be a function');

const testGame={
  stage:'play',round:1,turn:0,hazards:[],
  units:[
    {uid:'u1',name:'P1',owner:0,phase:1,hp:10,hpNow:8,apNow:3,epNow:4,atk:4,roundBuff:0,status:[]},
    {uid:'u2',name:'AI',owner:1,phase:1,hp:10,hpNow:10,apNow:5,epNow:6,atk:5,roundBuff:0,status:[]}
  ],
  players:[
    {vp:2,scrap:4,discard:[],abilities:[]},
    {vp:4,scrap:6,discard:[],abilities:[]}
  ]
};

// Player 1 score from their perspective
const s0=Abilities.score(testGame,0);
const s1=Abilities.score(testGame,1);
assert.ok(s1>s0,'Player 1 has higher VP, HP, AP, EP and scrap, so their score must be higher');

// 2. Solo perspective ('player' and 'ai')
const soloMockGame={
  stage:'play',round:1,turn:0,hazards:[],
  units:[
    {uid:'u1',name:'PlayerMech',owner:'player',phase:1,hp:10,hpNow:8,apNow:3,epNow:4,atk:4,roundBuff:0,status:[]},
    {uid:'u2',name:'AiMech',owner:'ai',phase:1,hp:10,hpNow:10,apNow:5,epNow:6,atk:5,roundBuff:0,status:[]}
  ],
  players:{
    player:{vp:2,scrap:4,discard:[],abilities:[]},
    ai:{vp:4,scrap:6,discard:[],abilities:[]}
  }
};
const sPlayer=Abilities.score(soloMockGame,'player');
const sAi=Abilities.score(soloMockGame,'ai');
assert.equal(sPlayer,s0,'Score for 0 and player must match on equivalent stats');
assert.equal(sAi,s1,'Score for 1 and ai must match on equivalent stats');

// 3. Solo AI ability selection:
// Set up AI Breloom with 2 abilities:
// Slot 1: Spore Launcher (2 damage + weakens if phase close) - damaging/status
// Slot 2: Mushroom Stomp (4 damage, heals on kill) - damaging
// Enemy target A has 2 HP and 0 AP -> Mushroom Stomp destroys it (+2 VP, +24 VP swing in score).
// Enemy target B has 10 HP and 5 AP.
// AI should score target A higher than target B because KO yields massive VP.
const breloom={
  uid:'ai_breloom',id:'asset-breloom',name:'Breloom',class:'Combat',owner:'ai',phase:1,
  hp:7,hpNow:7,ap:6,apNow:6,ep:5,epNow:5,atk:4,roundBuff:0,status:[]
};
const weakEnemy={
  uid:'p_weak',id:'dummy_weak',name:'WeakFoe',class:'Plant',owner:'player',phase:1,
  hp:7,hpNow:2,ap:0,apNow:0,ep:3,epNow:3,atk:3,roundBuff:0,status:[]
};
const healthyEnemy={
  uid:'p_healthy',id:'dummy_healthy',name:'HealthyFoe',class:'Plant',owner:'player',phase:2,
  hp:10,hpNow:10,ap:6,apNow:6,ep:3,epNow:3,atk:5,roundBuff:0,status:[]
};

const gTest={
  round:1,turn:0,stage:'play',log:[],hazards:[],
  units:[breloom,weakEnemy,healthyEnemy],
  players:{
    player:{vp:0,scrap:2,discard:[],abilities:[],hand:[],deck:[]},
    ai:{vp:0,scrap:2,discard:[],abilities:[],hand:[],deck:[]}
  }
};

const base=Abilities.score(gTest,'ai');

// Simulate Slot 2 on weak enemy
const simG_weak=JSON.parse(JSON.stringify(gTest));
simG_weak.players.player.discard=[];
simG_weak.players.ai.discard=[];
simG_weak.players.ai.abilities=[];
const simBreloomWeak=simG_weak.units.find(u=>u.uid===breloom.uid);
Abilities.resolve(simG_weak,simBreloomWeak,2,[weakEnemy.uid]);
const scWeak=Abilities.score(simG_weak,'ai');

// Simulate Slot 2 on healthy enemy
const simG_healthy=JSON.parse(JSON.stringify(gTest));
simG_healthy.players.player.discard=[];
simG_healthy.players.ai.discard=[];
simG_healthy.players.ai.abilities=[];
const simBreloomHealthy=simG_healthy.units.find(u=>u.uid===breloom.uid);
Abilities.resolve(simG_healthy,simBreloomHealthy,2,[healthyEnemy.uid]);
const scHealthy=Abilities.score(simG_healthy,'ai');

assert.ok(scWeak>scHealthy,'Destroying the weak enemy must score higher than hitting the healthy enemy');
assert.ok(scWeak>base+0.01,'A damaging ability that destroys an enemy must beat the base score');

// 4. Verify only damaging/status abilities are used
const dmg=a=>a.effects?.some(e=>e.damage!=null||e.status||e.hazard?.dmg!=null);
const blAbil1=Abilities.get(breloom,1);
const blAbil2=Abilities.get(breloom,2);
assert.equal(dmg(blAbil1),true,'Spore Launcher is damaging');
assert.equal(dmg(blAbil2),true,'Mushroom Stomp is damaging');

console.log('Solo AI ability scoring and harness parity test passed.');
