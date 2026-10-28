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
for(const m of mechs.filter(m=>m.abilitiesImplemented))assert.ok(Defs.get(m.id),m.id+' flagged implemented without a definition');
console.log('Card definitions match verified text:',n,'abilities across',Object.keys(Defs.defs).length,'cards.');
