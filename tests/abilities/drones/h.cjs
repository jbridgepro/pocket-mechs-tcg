// Helpers for drone tests: a host Mech wearing a drone, and the attach trigger.
const H=require('../helpers.cjs');
const wear=(host,key)=>{host.support=key;return host};
const attach=(g,u,key,free=false)=>{u.support=key;H.Triggers.fire(g,'onAttach',{unit:u,free})};
module.exports={...H,wear,attach};
