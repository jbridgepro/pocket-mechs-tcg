(function(){
'use strict';
const dialog=document.getElementById('cardPreview');
const card=document.getElementById('previewCard');
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
let x=0,y=0,drag=null;
function paint(){card.style.setProperty('--tilt-x',x+'deg');card.style.setProperty('--tilt-y',y+'deg')}
function reset(){x=0;y=0;drag=null;card.classList.remove('is-dragging');paint()}
card.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,x,y};card.classList.add('is-dragging');card.setPointerCapture(e.pointerId)});
card.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;y=clamp(drag.y+(e.clientX-drag.startX)*0.09,-12,12);x=clamp(drag.x-(e.clientY-drag.startY)*0.09,-9,9);paint()});
function end(e){if(!drag||drag.id!==e.pointerId)return;drag=null;card.classList.remove('is-dragging')}
card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end);card.addEventListener('lostpointercapture',end);
document.getElementById('previewTiltLeft').addEventListener('click',()=>{y=clamp(y-4,-12,12);paint()});
document.getElementById('previewTiltRight').addEventListener('click',()=>{y=clamp(y+4,-12,12);paint()});
document.getElementById('previewTiltReset').addEventListener('click',reset);
dialog.addEventListener('close',reset);
})();
