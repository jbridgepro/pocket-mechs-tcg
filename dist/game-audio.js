/* Original Pocket Mechs soundtrack and effects, synthesized in the browser. */
(function(root){
'use strict';
const KEY='pm_audio_settings_v1',defaults={music:true,effects:true,musicVolume:0.28,effectsVolume:0.55};
const clamp=(value,fallback)=>Number.isFinite(Number(value))?Math.max(0,Math.min(1,Number(value))):fallback;
function normalize(data){data=data&&typeof data==='object'?data:{};return {music:typeof data.music==='boolean'?data.music:defaults.music,effects:typeof data.effects==='boolean'?data.effects:defaults.effects,musicVolume:clamp(data.musicVolume,defaults.musicVolume),effectsVolume:clamp(data.effectsVolume,defaults.effectsVolume)}}
let settings;try{settings=normalize(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{settings=normalize({})}
let context=null,musicBus=null,effectsBus=null,musicDuck=null,driveBus=null,master=null,noiseBuffer=null,activated=false,timer=null,nextTime=0,step=0,voices=0;
// Eight bars of original melodic synth, with a second phrase and turnaround.
const lead=[
 [76,null,null,79,null,81,null,79,76,null,74,null,72,null,74,null],
 [76,null,79,null,83,null,81,null,79,null,76,null,74,null,72,null],
 [74,null,null,77,null,81,null,77,74,null,72,null,69,null,72,null],
 [74,null,77,null,81,null,84,null,83,null,81,null,79,null,76,null],
 [76,null,null,79,null,83,null,86,84,null,83,null,79,null,76,null],
 [74,null,77,null,81,null,84,null,81,null,79,null,77,null,74,null],
 [72,null,null,76,null,79,null,83,81,null,79,null,76,null,74,null],
 [69,null,72,null,74,null,76,null,79,null,77,null,74,null,76,null]
];
const chords=[[48,52,55],[45,48,52],[41,45,48],[43,47,50],[48,52,55],[41,45,48],[45,48,52],[43,47,50]];
const tick=60/132/4,hz=n=>440*Math.pow(2,(n-69)/12);
function volume(){if(!context)return;musicBus.gain.setTargetAtTime(settings.music?settings.musicVolume*.45:0,context.currentTime,.035);effectsBus.gain.setTargetAtTime(settings.effects?settings.effectsVolume*.52:0,context.currentTime,.02)}
function envelope(gain,time,attack,hold,end,level){gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,level),time+attack);gain.gain.setValueAtTime(Math.max(.0002,level*.72),time+hold);gain.gain.exponentialRampToValueAtTime(.0001,time+end)}
function tone(bus,time,freq,duration,type='triangle',level=.1,endFreq,attack=.012){if(!context||voices>=52)return;let osc,gain;try{osc=context.createOscillator();gain=context.createGain();voices++;osc.type=type;osc.frequency.setValueAtTime(Math.max(20,freq),time);if(endFreq)osc.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),time+duration*.8);envelope(gain,time,attack,Math.max(attack+.005,duration*.48),duration,level);osc.connect(gain);gain.connect(bus);osc.onended=()=>{voices=Math.max(0,voices-1);osc.disconnect();gain.disconnect()};osc.start(time);osc.stop(time+duration+.015)}catch{voices=Math.max(0,voices-1);try{osc?.disconnect();gain?.disconnect()}catch{}}}
function noise(bus,time,duration,level,filterHz=1800,type='highpass'){if(!context||!noiseBuffer||voices>=52)return;let source,filter,gain;try{source=context.createBufferSource();filter=context.createBiquadFilter();gain=context.createGain();voices++;source.buffer=noiseBuffer;filter.type=type;filter.frequency.setValueAtTime(filterHz,time);if(filter.Q)filter.Q.value=type==='bandpass'?1.7:.7;envelope(gain,time,.005,Math.max(.012,duration*.25),duration,level);source.connect(filter);filter.connect(gain);gain.connect(bus);source.onended=()=>{voices=Math.max(0,voices-1);source.disconnect();filter.disconnect();gain.disconnect()};source.start(time);source.stop(time+duration+.01)}catch{voices=Math.max(0,voices-1);try{source?.disconnect();filter?.disconnect();gain?.disconnect()}catch{}}}
function metal(bus,t,base,level=.05){tone(bus,t,base,.19,'square',level,base*.72,.003);tone(bus,t+.008,base*1.47,.11,'triangle',level*.7,base*1.14,.003);tone(bus,t+.015,base*2.19,.075,'sine',level*.55,base*1.8,.003);noise(bus,t,.035,level*.7,base*2,'bandpass')}
function scheduleStep(index,t){const bar=Math.floor(index/16)%8,i=index%16,chord=chords[bar],note=lead[bar][i];
 // Driven bass, mechanical syncopation, and a wider chord on each bar.
 if(i===0){for(const n of chord)tone(musicBus,t,hz(n+12),1.35,'triangle',.028,null,.15)}
 if(i%4===0||i===10){const fundamental=hz(chord[0]-(i===10?0:12));tone(driveBus,t,fundamental,.20,'sawtooth',.06,fundamental*.97,.006);tone(musicBus,t,fundamental*.5,.15,'sine',.055,null,.006)}
 if(i%2===1){const n=chord[([0,1,2,1,2,1,0,2][Math.floor(i/2)]+bar)%3]+24;tone(driveBus,t,hz(n),.09,'square',.022,hz(n)*.994,.006)}
 if(note!=null){tone(driveBus,t,hz(note),.18,'sawtooth',.046,hz(note)*.997,.01);tone(musicBus,t,hz(note)*1.003,.16,'triangle',.045,null,.018)}
 if(i===0||i===8||i===14&&bar%2===1){tone(musicBus,t,118,.18,'sine',.20,42,.005);noise(musicBus,t,.035,.025,1500)}
 if(i===4||i===12){noise(musicBus,t,.12,.07,1100,'bandpass');tone(musicBus,t,200,.11,'triangle',.055,90,.005);metal(musicBus,t+.01,440,.022)}
 if(i%2===0)noise(musicBus,t,.034,i%4===0?.025:.015,4800);if(i===3||i===11)metal(musicBus,t,720+(bar%2)*120,.016);
 if(bar===7&&i>=12)noise(musicBus,t,.035,.035,4500);
}
function schedule(){if(!context||context.state!=='running'||document.hidden||!settings.music)return;const now=context.currentTime;if(nextTime<now-.5)nextTime=now+.04;while(nextTime<now+.18){scheduleStep(step%128,nextTime);nextTime+=tick;step++}}
function beginMusic(){if(!context||context.state!=='running'||!settings.music||document.hidden||timer)return;nextTime=context.currentTime+.06;schedule();timer=setInterval(schedule,90)}
function stopMusic(){if(timer){clearInterval(timer);timer=null}}
function init(){if(context)return true;const Audio=root.AudioContext||root.webkitAudioContext;if(!Audio)return false;try{context=new Audio();musicBus=context.createGain();effectsBus=context.createGain();musicDuck=context.createGain();driveBus=context.createGain();master=context.createGain();master.gain.value=.7;if(context.createWaveShaper){const grit=context.createWaveShaper(),curve=new Float32Array(2048);for(let i=0;i<curve.length;i++){const x=2*i/(curve.length-1)-1;curve[i]=Math.tanh(x*2.3)/Math.tanh(2.3)}grit.curve=curve;const trim=context.createGain();trim.gain.value=.48;driveBus.connect(grit);grit.connect(trim);trim.connect(musicBus)}else driveBus.connect(musicBus);musicBus.connect(musicDuck);musicDuck.connect(master);effectsBus.connect(master);if(context.createDynamicsCompressor){const limiter=context.createDynamicsCompressor();limiter.threshold.value=-12;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.18;master.connect(limiter);limiter.connect(context.destination)}else master.connect(context.destination);if(context.createBuffer){noiseBuffer=context.createBuffer(1,context.sampleRate,context.sampleRate);const data=noiseBuffer.getChannelData(0);let seed=497;for(let i=0;i<data.length;i++){seed=(seed*16807)%2147483647;data[i]=(seed/2147483647)*2-1}}volume();return true}catch{context=null;return false}}
function activate(){activated=true;if(!init())return;Promise.resolve(context.resume()).then(()=>{volume();beginMusic()}).catch(()=>{})}
function effect(kind,cls){if(!activated||!context||context.state!=='running'||!settings.effects||settings.effectsVolume<=0||document.hidden)return;const t=context.currentTime+.012,element=String(cls||'').toLowerCase();if(kind==='ui'){tone(effectsBus,t,540,.045,'square',.022,330,.003);tone(effectsBus,t+.015,1100,.045,'sine',.025,760,.003);return}
 if(musicDuck?.gain){musicDuck.gain.setTargetAtTime(.7,t,.02);musicDuck.gain.setTargetAtTime(1,t+.16,.18)}
 if(kind==='deploy'||kind==='shift'){noise(effectsBus,t,.28,.10,750,'bandpass');tone(effectsBus,t,110,.32,'sawtooth',.11,390);tone(effectsBus,t+.06,170,.21,'square',.045,440);metal(effectsBus,t+.15,510,.06);tone(effectsBus,t+.19,90,.17,'sine',.12,43,.004);return}
 if(kind==='heal'){tone(effectsBus,t,440,.25,'sine',.09,660);tone(effectsBus,t+.09,660,.25,'triangle',.075,990);tone(effectsBus,t+.18,990,.24,'sine',.055,1320);return}
 if(kind==='shield'||kind==='attach'){noise(effectsBus,t,.14,.07,1300,'bandpass');metal(effectsBus,t,580,.07);tone(effectsBus,t+.03,860,.26,'sine',.045,410);tone(effectsBus,t+.10,110,.16,'sine',.10,45,.004);return}
 if(kind==='status'){tone(effectsBus,t,490,.10,'square',.055,220);tone(effectsBus,t+.11,310,.15,'triangle',.065,150);return}
 const profiles={pyro:[250,75,900],aqua:[620,170,1400],lightning:[1100,240,5000],arctic:[1250,550,4200],plant:[430,170,1800],earth:[150,45,700],cosmic:[880,270,2800],shadow:[260,65,600],draconic:[310,65,1200],aerial:[700,240,3200],toxic:[390,120,1000]};const [start,end,filter]=profiles[element]||[330,80,1500];
 noise(effectsBus,t,.22,kind==='stomp'?.16:.11,filter,'bandpass');tone(effectsBus,t,start,.24,element==='aqua'?'sine':'sawtooth',.11,end,.005);tone(effectsBus,t+.025,108,.26,'sine',.22,33,.004);metal(effectsBus,t+.035,Math.max(200,start*1.8),.06);tone(effectsBus,t+.08,150,.13,'square',.035,65,.004);
 if(element==='lightning'||element==='arctic'){noise(effectsBus,t+.09,.10,.08,4200);tone(effectsBus,t+.10,start*1.3,.12,'square',.035,end,.004)}
 if(kind==='spore'||kind==='ability'){tone(effectsBus,t+.08,start*1.5,.19,'sine',.07,start*2,.008)}
}
function update(patch){settings=normalize({...settings,...patch});try{localStorage.setItem(KEY,JSON.stringify(settings))}catch{}volume();if(settings.music)beginMusic();else stopMusic();syncControls();return {...settings}}
function syncControls(){for(const [id,val] of [['audioMusicEnabled',settings.music],['audioEffectsEnabled',settings.effects]]){const e=document.getElementById(id);if(e)e.checked=val}for(const [id,val] of [['audioMusicVolume',settings.musicVolume],['audioEffectsVolume',settings.effectsVolume]]){const e=document.getElementById(id);if(e){e.value=Math.round(val*100);const output=document.getElementById(id+'Value');if(output)output.textContent=e.value+'%'}}}
function bind(){syncControls();[['audioMusicEnabled','music'],['audioEffectsEnabled','effects']].forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.addEventListener('change',()=>update({[key]:el.checked}))});[['audioMusicVolume','musicVolume'],['audioEffectsVolume','effectsVolume']].forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>update({[key]:Number(el.value)/100}))})}
document.addEventListener('pointerdown',activate,{once:true});document.addEventListener('keydown',activate,{once:true});document.addEventListener('click',e=>{if(e.target.closest('button,.draftcard'))effect('ui')});document.addEventListener('visibilitychange',()=>{if(document.hidden){stopMusic();if(context?.state==='running')context.suspend().catch(()=>{})}else if(activated&&context){Promise.resolve(context.resume()).then(beginMusic).catch(()=>{})}});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
root.GameAudio={effect,update,getSettings:()=>({...settings}),activate};
})(typeof window!=='undefined'?window:globalThis);
