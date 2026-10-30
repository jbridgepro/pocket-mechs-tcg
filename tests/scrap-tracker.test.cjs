const assert=require('assert');
const Scrap=require('../dist/scrap-tracker.js');
assert.equal(Scrap.selectedTotal([{id:'a',sp:2},{id:'b',sp:5},{id:'c',sp:0}],['a','c']),2);
let tracker=Scrap.observe(null,0,'',1);tracker=Scrap.observe(tracker,7,'Opening draft',1);tracker=Scrap.observe(tracker,4,'Deploy',1);tracker=Scrap.observe(tracker,6,'New round',2);
assert.deepEqual(tracker.entries.map(x=>x.delta),[2,-3,7]);assert.equal(tracker.entries[0].balance,6);
assert.match(Scrap.price(3,5),/Need 2 more/);assert.match(Scrap.price(3,0),/Free/);assert.match(Scrap.price(7,3),/7 − 3 = 4/);
assert.match(Scrap.panel(9,[],1),/\+1 SP/);assert.match(Scrap.panel(12,[],1),/adjusts balance to 10/);
assert(!Scrap.panel(1,[{reason:'<script>',delta:1,balance:1}],1).includes('<script>'));
console.log('Scrap draft totals, balance history, costs and round forecast passed.');
