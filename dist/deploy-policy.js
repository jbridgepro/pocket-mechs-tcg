(function(root){
'use strict';
function check({card,phase,units,owner,scrap,active=true,max=5}){if(!active)return 'Wait until your turn to deploy.';if(!card)return 'Choose a Mech from your hand.';if(!Number.isInteger(phase)||phase<0||phase>4)return 'Choose a valid phase.';const friendly=units.filter(u=>u.owner===owner);if(friendly.length>=max)return 'Your field is full: maximum five Mechs.';if(friendly.some(u=>u.phase===phase))return 'This phase already has one of your Mechs.';if(Number(scrap)<Number(card.cost||0))return `Need ${Number(card.cost||0)-Number(scrap)} more Scrap.`;return ''}
function suggested(card,units,owner){const preferred=Math.max(0,Math.min(4,(Number(card?.speed)||3)-1));const free=i=>!units.some(u=>u.owner===owner&&u.phase===i);return free(preferred)?preferred:([0,1,2,3,4].find(free)??preferred)}
root.DeployPolicy={check,suggested};if(typeof module!=='undefined')module.exports=root.DeployPolicy;
})(typeof globalThis!=='undefined'?globalThis:this);
