const {assert,Abilities,make,foe,game,use}=require('./helpers.cjs');
// Tranquil Aura: -3 ATK to every enemy within 1 phase this round; once per round
let s=make('sylveon'),a=foe({phase:s.phase,atk:6}),b=foe({phase:s.phase+1,atk:6}),far=foe({phase:4,atk:6}),g=game(s,a,b,far);use(g,s,1);
assert.deepEqual([s.epNow,a.roundBuff,b.roundBuff,far.roundBuff],[1,-3,-3,0]);g.players[0].abilities=[];assert.equal(Abilities.canUse(g,s,1).reason,'Already used this round.');
// Piercing Fairy Strike: only Draconic targets; ATK direct damage; Sylveon falls back 1 phase and loses 3 AP
s=make('sylveon');const dragon=foe({phase:s.phase,class:'Draconic',apNow:9,hp:30,hpNow:30}),other=foe({phase:s.phase,class:'Pyro'});g=game(s,dragon,other);
assert.deepEqual(Abilities.targets(g,s,2),[dragon.uid]);use(g,s,2);assert.deepEqual([s.epNow,dragon.hpNow,dragon.apNow,s.phase,s.apNow],[0,23,9,3,3]);   // 7 ATK direct; moved 2->3
s=make('sylveon');const d2=foe({phase:s.phase,class:'Draconic',hp:30,hpNow:30}),blocker=make('breloom',{owner:0,phase:s.phase+1});g=game(s,d2,blocker);use(g,s,2);assert.deepEqual([s.phase,s.apNow],[2,3]);   // lane behind taken: stays, still pays AP
s=make('sylveon');g=game(s,foe({phase:s.phase,class:'Pyro'}));assert.equal(Abilities.canUse(g,s,2).reason,'No legal target in range.');
s=make('sylveon',{apNow:2});const d3=foe({phase:s.phase,class:'Draconic'});g=game(s,d3);use(g,s,2);assert.equal(s.apNow,0);   // never below 0
console.log('Sylveon: attack aura and Draconic-only strike passed.');
