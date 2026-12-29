// Four lo-fi beats, made for this planner. They only play when someone presses play.
{
const L=window.PL,{A,$,esc,say}=L;
const BEATS=[['tide','Low Tide','Electric piano and waves',155.6757,['#1f7f9c','#ffd08a']],['rain','Rainy Library','Soft piano and rain',155.2941,['#3d5573','#a9c4dc']],['bus','Night Bus','Drums, bass and guitar',160,['#2b2350','#ff9f6b']],['sunrise','Slow Sunrise','Warm pads and kalimba',154.8387,['#b9527a','#ffd98f']]];
const K='pl.music',P=(()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}})();const keep=()=>{try{localStorage.setItem(K,JSON.stringify({b:P.b,v:P.v}))}catch(e){}};P.v=P.v??.6;
let ac,gain,src=null,now='',want='',open=false;const buf={};
const css=document.createElement('style');css.textContent=`
#mup{position:fixed;z-index:12;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:var(--bg);color:var(--ink);border:3px solid var(--ink);border-radius:22px;padding:14px 16px;display:none;text-align:left}
#mup h2{font-size:21px;margin:0}.bt{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;border:0;background:none;color:inherit;text-align:left;padding:6px;border-radius:14px;min-height:60px;cursor:pointer}.bt:hover,.bt[aria-pressed=true]{background:var(--soft)}
.bt i{width:48px;height:48px;border-radius:12px;display:flex;align-items:flex-end;justify-content:center;gap:3px;padding-bottom:11px;background:linear-gradient(var(--a),var(--b))}.bt i s{width:5px;height:9px;border-radius:3px;background:#fff}.bt i s:nth-child(2){height:17px}.bt i s:nth-child(3){height:12px}.bt i s:nth-child(4){height:20px}
.bt[aria-pressed=true] i s{animation:eq .7s infinite alternate ease-in-out;transform-origin:bottom}.bt i s:nth-child(2){animation-delay:-.3s!important}.bt i s:nth-child(3){animation-delay:-.5s!important}.bt i s:nth-child(4){animation-delay:-.15s!important}@keyframes eq{from{transform:scaleY(.35)}to{transform:scaleY(1.15)}}
.bt b{display:block;font-size:16.5px;line-height:1.2}.bt span span{color:var(--mut);font-size:14px}.bt em{font-style:normal;font-weight:800;font-size:14px;color:var(--act);padding-right:4px}#mup label{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;margin-top:6px;font-weight:700}
#mu.on{background:var(--sun);color:#3b2a00}
@media(max-width:560px){.sm .ic:has(#mu.on){display:flex}.sm .ic:has(#mu.on)>:not(#mu){display:none}}`;document.head.append(css);
const box=document.createElement('div');box.id='mup';box.setAttribute('role','dialog');box.setAttribute('aria-label','Music');document.body.append(box);
const row=(b,a='mpl')=>`<button class="bt" data-a="${a}" data-k="${b[0]}" aria-pressed="${now==b[0]}" style="--a:${b[4][0]};--b:${b[4][1]}"><i aria-hidden="true"><s></s><s></s><s></s><s></s></i><span><b>${b[1]}</b><span>${b[2]}</span></span><em>${want==b[0]&&now!=b[0]?'Loading':now==b[0]?'Pause':'Play'}</em></button>`;
const chip=()=>{const c=$('mu');if(!c)return;c.classList.toggle('on',!!now);c.textContent=now?'Playing':'Music';c.setAttribute('aria-expanded',open);c.setAttribute('aria-label',now?`Music: ${BEATS.find(b=>b[0]==now)[1]} is playing`:'Music')};
function draw(){chip();box.style.display=open?'block':'none';if(!open)return;const f=document.activeElement?.closest?.('#mup')?document.activeElement.dataset.k:'';box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h2>Lo-fi beats</h2><button class="lk" data-a="mus0" style="margin:0">Close</button></div>${BEATS.map(b=>row(b)).join('')}<label>Volume<input type="range" id="mvol" min="0" max="100" value="${Math.round(P.v*100)}"></label>`;
 if(f)box.querySelector(`[data-k="${f}"]`)?.focus();
 const r=$('mu').getBoundingClientRect(),h=box.offsetHeight,w=box.offsetWidth;box.style.left=Math.max(12,Math.min(innerWidth-w-12,r.width?r.right-w:innerWidth-w-12))+'px';box.style.top=Math.max(12,Math.min(innerHeight-h-12,r.width?r.bottom+10:80))+'px'}
const ramp=(g,to,s)=>{const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(to,t+s)};
function wake(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;try{ac=new C({sampleRate:32000,latencyHint:'playback'})}catch(e){ac=new C()}gain=ac.createGain();gain.gain.value=P.v*P.v;gain.connect(ac.destination)}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}if(ac.state!='running')ac.resume().catch(()=>{})}
function halt(s=.5){if(!src)return;const o=src;src=null;now='';ramp(o.g,0,s);o.n.stop(ac.currentTime+s+.05)}
async function play(k){const b=BEATS.find(x=>x[0]==k);if(!b)return;try{wake()}catch(e){say('This browser cannot play the beats.');return}want=k;P.b=k;keep();
 if(!buf[k]){draw();try{const r=await fetch(`music/${k}.mp3`);if(!r.ok)throw 0;const d=await r.arrayBuffer();buf[k]=await new Promise((a,z)=>{const p=ac.decodeAudioData(d,a,z);p?.catch?.(z)})}catch(e){if(want==k){want='';draw();say('The beat did not load. Check your connection and try again.')}return}}
 if(want!=k)return;halt(.8);for(const x in buf)if(x!=k)delete buf[x];
 // The file repeats its first seconds at the end, so looping one second in has no audible seam.
 const n=ac.createBufferSource(),g=ac.createGain();n.buffer=buf[k];n.loop=true;n.loopStart=1;n.loopEnd=1+b[3];g.gain.value=0;n.connect(g).connect(gain);n.start();src={n,g};ramp(g,1,.8);now=k;want='';draw();window.PLFocus?.beat?.()}
const stop=()=>{want='';halt();draw();window.PLFocus?.beat?.()};
A.mus0=()=>{open=!open;draw();if(open)box.querySelector('.bt')?.focus({preventScroll:true});else $('mu')?.focus({preventScroll:true})};
A.mpl=e=>{const k=e.dataset.k;now==k||want==k?stop():play(k)};
box.addEventListener('input',e=>{if(e.target.id!='mvol')return;e.stopPropagation();P.v=e.target.value/100;keep();if(gain)ramp(gain,P.v*P.v,.05)});
document.addEventListener('click',e=>{if(open&&e.isTrusted&&!e.target.closest('#mup,#mu')&&document.contains(e.target)){open=false;draw()}});document.addEventListener('keydown',e=>{if(e.key=='Escape'&&open)A.mus0()});addEventListener('resize',()=>open&&draw());
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&now&&ac?.state!='running')ac.resume().catch(()=>{})});
let dk;window.PLMusic={BEATS,play,stop,row,on:()=>now,last:()=>P.b||'tide',
 // turn down while a voice talks over it
 duck(s){if(!now)return;ramp(gain,P.v*P.v*.25,.2);clearTimeout(dk);dk=setTimeout(()=>ramp(gain,P.v*P.v,.6),s*1000)},_:()=>({t:ac?.currentTime,s:ac?.state,g:gain?.gain.value})};
chip();
}
