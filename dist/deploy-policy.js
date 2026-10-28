(function(root){
'use strict';
function check({card,phase,units,owner,scrap,active=true,max=5}){if(!active)return 'Wait until your turn to deploy.';if(!card)return 'Choose a Mech from your hand.';if(!Number.isInteger(phase)||phase<0||phase>4)return 'Choose a valid phase.';const friendly=units.filter(u=>u.owner===owner);if(friendly.length>=max)return 'Your field is full: maximum five Mechs.';if(friendly.some(u=>u.phase===phase))return 'This phase already has one of your Mechs.';if(Number(scrap)<Number(card.cost||0))return `Need ${Number(card.cost||0)-Number(scrap)} more Scrap.`;return ''}
function suggested(card,units,owner){const preferred=printed(card)-1;const free=i=>!units.some(u=>u.owner===owner&&u.phase===i);return free(preferred)?preferred:([0,1,2,3,4].find(free)??preferred)}
function printed(card){const n=Number(card?.printedPhase??card?.speed);return Number.isInteger(n)&&n>=1&&n<=5?n:3}
function penalty(card,phase=card?.phase){const delta=Number(phase)+1-printed(card);return {atk:Math.max(0,delta),ap:Math.max(0,-delta)}}
const marked=(unit,name)=>!!unit.status?.some(s=>s.name===name);
function effectiveAttack(unit,phase=unit.phase){return Math.max(0,(Number(unit.atk)||0)+(Number(unit.roundBuff)||0)-penalty(unit,phase).atk-(marked(unit,'beguiled')?2:0))}
function effectiveAP(unit,phase=unit.phase){return marked(unit,'armorless')?0:Math.max(0,(Number(unit.apNow)||0)-penalty(unit,phase).ap)}
function absorbAP(unit,amount){const used=Math.min(effectiveAP(unit),Math.max(0,Number(amount)||0));unit.apNow=Math.max(0,(Number(unit.apNow)||0)-used);return used}
function describe(card,phase){const p=penalty(card,phase);return p.atk?`−${p.atk} ATK`:p.ap?`−${p.ap} AP`:'No penalty'}
root.DeployPolicy={check,suggested,printed,penalty,effectiveAttack,effectiveAP,absorbAP,describe};if(typeof module!=='undefined')module.exports=root.DeployPolicy;
})(typeof globalThis!=='undefined'?globalThis:this);
