// A fast slice of the simulation: invariants hold, games end, and a seed always replays identically.
const assert=require('node:assert/strict');
const {playMatch,newStats}=require('./sim-lib.cjs');
const stats=newStats(),results=[];
for(let seed=1;seed<=12;seed++)results.push(playMatch(seed,stats));
for(const r of results)assert.deepEqual(r.problems,[],r.problems.join('\n'));
assert.ok(results.every(r=>r.winner===0||r.winner===1),'every game finishes');
assert.ok(results.every(r=>r.rounds<=40));
// the AI really exercises abilities and attacks
const abil=Object.values(stats.cards).reduce((n,c)=>n+Object.values(c.abil).reduce((m,a)=>m+a.uses,0),0),atk=Object.values(stats.cards).reduce((n,c)=>n+c.attacks,0);
assert.ok(abil>20&&atk>50,'abilities '+abil+', attacks '+atk);
// determinism: same seed, same game
const again=playMatch(5,newStats());assert.deepEqual([again.winner,again.rounds,again.applies,again.vp],[results[4].winner,results[4].rounds,results[4].applies,results[4].vp]);
console.log('Simulation smoke: 12 seeded games, invariants, termination, activity and replay determinism passed.');
