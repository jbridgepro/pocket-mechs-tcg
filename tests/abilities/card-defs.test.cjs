// Every implemented card must agree with the verified card text: names, costs (badge wins, approved rulings aside) and a verified stamp.
const {assert,mechs}=require('./helpers.cjs');
const Defs=require('../../dist/rules/card-defs.js');const text=require('../../dist/card-text.json').cards;
const noBadge={'asset-talonflame':'R-014'},slotOverride={'asset-articuno':[0]};   // cost chosen by ruling (R-014, R-001a)
let n=0;
for(const [id,def] of Object.entries(Defs.defs)){
  const card=text.find(c=>c.id===id);assert.ok(card,id+' missing from card-text.json');assert.ok(def.verified?.date,id+' has no verified stamp');
  assert.equal(def.abilities.length,card.abilities.length,id+' ability count');
  assert.ok(mechs.find(m=>m.id===id)?.abilitiesImplemented,id+' not flagged abilitiesImplemented');
  def.abilities.forEach((a,i)=>{
    const printed=card.abilities[i];assert.ok(printed.name.toLowerCase().includes(a.name.toLowerCase()),id+' ability '+(i+1)+' name: '+a.name+' vs '+printed.name);
    assert.equal(a.text.replace(/^(Passive|Active): /,''),printed.text,id+' ability '+(i+1)+' text matches card');
    const badge=parseInt((printed.badge||'').match(/\d+/)?.[0]);
    if(!a.passive&&!noBadge[id]&&!slotOverride[id]?.includes(i)&&Number.isFinite(badge)&&!(id==='asset-greninja'&&i===0))assert.equal(a.cost,badge,id+' '+a.name+' cost vs badge');
    n++;
  });
}
// drones and armor: name, text and printed cost
const group=text.filter(c=>c.group!=='mech');let items=0;
for(const [key,it] of Object.entries(Defs.items)){
  const card=group.find(c=>c.header.toLowerCase().startsWith(it.name.split(' ')[0].toLowerCase())||c.name.toLowerCase().startsWith(it.name.split(' ')[0].toLowerCase()));
  assert.ok(card,key+' missing from card-text.json');assert.ok(it.verified?.date,key+' has no verified stamp');
  assert.equal(it.abilities.length,card.abilities.length,key+' ability count');
  const cost=+(card.header.match(/(\d+) SP/)||card.header.match(/cost (\d+)/))[1];assert.equal(it.cost,cost,key+' cost vs card');
  it.abilities.forEach((a,i)=>{assert.ok(card.abilities[i].name.toLowerCase().includes(a.name.toLowerCase()),key+' ability name '+a.name+' vs '+card.abilities[i].name);assert.equal(a.text,card.abilities[i].text,key+' text '+(i+1));items++});
}
assert.equal(Object.keys(Defs.items).length,16);
for(const m of mechs.filter(m=>m.abilitiesImplemented))assert.ok(Defs.get(m.id),m.id+' flagged implemented without a definition');
console.log('Card definitions match verified text:',n,'mech abilities across',Object.keys(Defs.defs).length,'cards, plus',items,'drone/armor effects across 16 items.');
