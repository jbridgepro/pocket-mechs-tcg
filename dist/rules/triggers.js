(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const Defs=node?require('./card-defs.js'):root.CardDefs;
const MAX_DEPTH=2;
const T={runner:null};
// Fires every matching passive on units in play. oncePer:'turn'|'round' is tracked on the unit.
// Depth is capped so a recoil passive cannot trigger itself or another recoil forever.
T.fire=function(g,name,ctx){
  if((g._depth||0)>=MAX_DEPTH||!T.runner)return;
  g._depth=(g._depth||0)+1;
  try{
    for(const u of [...g.units]){
      for(const [i,p] of Defs.passivesOf(u).entries()){
        if(p.on!==name||(p.if&&!p.if(g,u,ctx)))continue;
        if(p.oncePer){const key=u.uid+':'+i,stamp=p.oncePer==='game'?'game':p.oncePer==='round'?g.round:g.round+':'+g.turn,used=g._used||(g._used={});if(used[key]===stamp)continue;used[key]=stamp}
        T.runner(g,u,p,ctx);
      }
    }
  }finally{g._depth--}
};
root.RulesTriggers=T;if(node)module.exports=T;
})(typeof globalThis!=='undefined'?globalThis:this);
