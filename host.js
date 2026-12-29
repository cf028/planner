// Runs the planner outside claude.ai. It supplies the three services the app expects:
// storage (this browser, plus an optional private GitHub repo) and Claude (your own API key).
// Nothing personal lives in this public repo.
(()=>{
if(window.claude?.use)return;
const API='https://api.github.com',FILE='planner.json',LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('pl.'+k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('pl.'+k,JSON.stringify(v));return true}catch(e){return false}}};
const wantDemo=/[?&]demo\b/.test(location.search);let cfg=LS.get('cfg',{}),docs=wantDemo?null:LS.get('docs',null),queue=LS.get('q',[]),remote=null,sha=null,subs=[],demo=false,timer=0,busy=null,state='',ready;
const opened=new Promise(r=>ready=r),bad=new Set(['__proto__','constructor','prototype']),obj=x=>x&&typeof x=='object'&&!Array.isArray(x);
const merge=(a,b)=>{const o={...(obj(a)?a:{})};for(const k in b)if(!bad.has(k))o[k]=obj(b[k])?merge(o[k],b[k]):b[k];return o};
const copy=x=>JSON.parse(JSON.stringify(x)),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const apply=(base,q)=>{const o={...base};for(const x of q)if(x.del)delete o[x.p];else o[x.p]=x.set?x.d:merge(o[x.p],x.d);return o};
const valid=x=>obj(x)&&obj(x.docs)&&obj(x.docs['state/settings'])&&Object.keys(x.docs).some(k=>/^weeks\/\d{4}-\d\d-\d\d$/.test(k))&&Object.entries(x.docs).every(([k,v])=>/^[a-z]+\/[\w-]+$/i.test(k)&&obj(v));
const emit=()=>subs.forEach(f=>f()),keep=()=>{if(demo)return;const a=LS.set('docs',docs),b=LS.set('q',queue);if(!a||!b)note('This browser is out of space, so changes may not be kept.')};
const synced=()=>!!(cfg.token&&cfg.repo);
function note(t){state=t;const e=document.querySelector('#hs [data-st]');if(e)e.textContent=t}
// ---------- private GitHub repo
const gh=async(path,o={})=>{const r=await fetch(API+path,{...o,cache:'no-store',headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:'Bearer '+(o.token||cfg.token)}});if(!r.ok)throw{status:r.status};return r.json()};
const b64=s=>{const u=new TextEncoder().encode(s);let o='';for(let i=0;i<u.length;i+=32768)o+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(o)},un64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function read(c=cfg){try{const r=await gh(`/repos/${c.repo}/contents/${FILE}`,{token:c.token});let t=r.content;if(!t&&r.sha)t=(await gh(`/repos/${c.repo}/git/blobs/${r.sha}`,{token:c.token})).content;const x=JSON.parse(un64(t));if(!valid(x))throw{status:'file'};return{sha:r.sha,docs:x.docs}}catch(e){if(e.status==404)return null;throw e}}
const why=e=>e?.status==401?'GitHub did not accept the token. It may have expired.':e?.status==403||e?.status==404?'The token cannot reach that repo. Check that it covers the repo with Contents set to read and write.':e?.status=='file'?'The planner file in that repo is not readable.':'Could not reach GitHub. Your changes are kept in this browser and will be sent later.';
const one=f=>(...a)=>busy=(busy||Promise.resolve()).catch(()=>{}).then(()=>f(...a));
const pull=one(async()=>{if(!synced()||demo)return;try{const r=await read();if(r&&r.sha!==sha){sha=r.sha;remote=r.docs;docs=apply(remote,queue);keep();emit()}if(!queue.length){note('Saved to your private repo.');side()}}catch(e){note(why(e))}});
const push=one(async()=>{clearTimeout(timer);if(demo||!synced()||!queue.length)return;for(let n=0;n<4;n++){try{if(!remote||n){const r=await read();remote=r?.docs||{};sha=r?.sha||null}
 const k=queue.length,next=apply(remote,queue.slice(0,k)),r=await gh(`/repos/${cfg.repo}/contents/${FILE}`,{method:'PUT',body:JSON.stringify({message:'Save planner',content:b64(JSON.stringify({v:1,docs:next},null,1)),...(sha?{sha}:{})})});
 sha=r.content.sha;remote=next;queue.splice(0,k);docs=apply(remote,queue);keep();emit();if(!queue.length){note('Saved to your private repo.');side();feeds();return}n=-1}catch(e){if(e.status==409||e.status==422){remote=null;continue}note(why(e));clearTimeout(timer);timer=setTimeout(push,60000);return}}note('GitHub is busy. Your changes are kept here and will be sent again.');timer=setTimeout(push,30000)});
const write=(p,d,set)=>{d=copy(d);docs={...docs,[p]:set?d:merge(docs[p],d)};if(synced()&&!demo){queue.push({p,d,...(set?{set:1}:{})});note('Saving.');clearTimeout(timer);timer=setTimeout(push,6000)}keep();setTimeout(emit,0)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(queue.length)push()}else pull()});
addEventListener('online',()=>{push();pull()});setInterval(()=>{if(!document.hidden)pull()},60000);
addEventListener('storage',e=>{if(e.key=='pl.docs'&&docs&&!demo){docs=LS.get('docs',docs);queue=LS.get('q',queue);emit()}});
const snap=p=>({id:p.split('/')[1],exists:p in docs,data:()=>p in docs?copy(docs[p]):undefined,metadata:{fromCache:false}});
const db={doc:p=>({get:async()=>snap(p),set:async d=>write(p,d,true),update:async d=>{if(!(p in docs))throw{code:'invalid_argument'};write(p,d)}}),
 collection:c=>({onSnapshot(f){let last='';const go=()=>{const k=Object.keys(docs).filter(p=>p.startsWith(c+'/')).sort(),j=JSON.stringify(k.map(p=>docs[p]));if(j===last)return;last=j;f({docs:k.map(snap),empty:!k.length,metadata:{fromCache:false}})};subs.push(go);setTimeout(go,0);return()=>{subs=subs.filter(x=>x!==go)}}})};
// ---------- Claude, with your own API key
const MODEL={quick:'claude-haiku-5-5',default:'claude-sonnet-5-6',complex:'claude-opus-5-6'};
const enc=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r({type:'image',source:{type:'base64',media_type:b.type||'image/jpeg',data:f.result.split(',')[1]}});f.onerror=()=>j({code:'image_rejected'});f.readAsDataURL(b)});
async function ask(input,o={}){if(!cfg.key){panel('key');throw{code:'not_granted'}}
 const m=typeof input=='string'?[{role:'user',content:input}]:input.map(x=>({role:x.role,content:x.content})),im=o.images?[...(o.images instanceof Blob?[o.images]:o.images)]:[];
 if(im.length){const l=m[m.length-1];l.content=[...await Promise.all(im.map(enc)),{type:'text',text:l.content}]}
 let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:o.signal,headers:{'content-type':'application/json','x-api-key':cfg.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:MODEL[o.modelTier]||MODEL.default,max_tokens:16000,stream:true,messages:m})})}catch(e){throw{code:o.signal?.aborted?'cancelled':'upstream_error'}}
 if(!r.ok){let t='';try{t=(await r.json()).error?.message||''}catch(e){}if(r.status==401){panel('key');note('Claude did not accept that key.')}throw{code:r.status==401||r.status==403?'not_granted':r.status==429?'rate_limited':r.status==413?'prompt_too_large':/credit|billing/i.test(t)?'no_credit':'upstream_error',message:t}}
 let text='',buf='',stop='';const rd=r.body.getReader(),dec=new TextDecoder();
 try{for(;;){const{done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const L=buf.split('\n');buf=L.pop();for(const l of L){if(!l.startsWith('data:'))continue;let e;try{e=JSON.parse(l.slice(5))}catch(x){continue}if(e.type=='error')throw{code:e.error?.type=='rate_limit_error'?'rate_limited':'upstream_error',text};if(e.type=='message_delta')stop=e.delta?.stop_reason||stop;if(e.type=='content_block_delta'&&e.delta?.type=='text_delta'){text+=e.delta.text;o.onText?.({text,delta:e.delta.text})}}}}catch(e){throw e.code&&typeof e.code=='string'?e:{code:o.signal?.aborted?'cancelled':'upstream_error',text}}
 if(stop=='refusal')throw{code:'refused'};if(!text.trim())throw{code:'empty_completion'};return{text,truncated:stop=='max_tokens',modelTierApplied:o.modelTier||'default'}}
const sample=(i,o)=>ask(i,o);
sample.json=async(i,o)=>{const{text}=await ask(i,o),a=text.search(/[[{]/),z=Math.max(text.lastIndexOf('}'),text.lastIndexOf(']'));for(const t of[text,text.slice(a,z+1)])try{return JSON.parse(t)}catch(e){}throw{code:'invalid_json',text}};
sample.limits=async()=>({maxPromptBytes:262144,images:{maxCount:12,maxInputBytes:5e6,mediaTypes:['image/jpeg','image/png','image/webp','image/gif']}});
window.claude={use:async n=>n=='db'?(await opened,db):n=='sample'?sample:null};
// ---------- a page that Muse and other assistants can read, kept next to the plan
let wrote=0,sent={};const side=async()=>{if(!cfg.share||demo||!synced()||!window.PLTalk)return;if(Date.now()-wrote<45000){clearTimeout(side.t);side.t=setTimeout(side,46000);return}wrote=Date.now();const F={'TODAY.md':PLTalk.sheet(),'MUSE.md':PlannerVoice.GUIDE(cfg.repo)};
 for(const[f,t]of Object.entries(F)){if(sent[f]===t)continue;let q=null;try{q=await gh(`/repos/${cfg.repo}/contents/${f}`)}catch(e){if(e.status!=404)return}try{if(!q||un64(q.content||'')!==t)await gh(`/repos/${cfg.repo}/contents/${f}`,{method:'PUT',body:JSON.stringify({message:'Update '+f,content:b64(t),...(q?{sha:q.sha}:{})})});sent[f]=t}catch(e){}}};
// Unlisted links (GitHub gists): the calendar feed, and the island your friends can visit
const GF={cal:['planner.ics','My planner calendar'],isl:['island.json','My planner island']},gtext=k=>k=='cal'?window.PLCal?.ics():window.PLPals?.data(),link=k=>cfg.g?.[k]?`https://gist.githubusercontent.com/${cfg.g[k].o}/${cfg.g[k].id}/raw/${GF[k][0]}`:'',gsent={};
const share=async k=>{if(!synced())return{ok:false,why:'Connect a private repo in Site settings first.'};const t=gtext(k);if(!t)return{ok:false,why:'There is nothing to share yet.'};try{const x=await gh('/gists',{method:'POST',body:JSON.stringify({description:GF[k][1],public:false,files:{[GF[k][0]]:{content:t}}})});cfg.g={...cfg.g,[k]:{id:x.id,o:x.owner.login}};LS.set('cfg',cfg);gsent[k]=t;return{ok:true}}catch(e){return{ok:false,why:e.status==403||e.status==404?'Your GitHub token cannot make links yet. On GitHub, open the token, and under Account permissions set Gists to Read and write.':e.status==401?'GitHub did not accept your token. It may have expired.':'GitHub could not be reached. Try again in a minute.'}}};
const unshare=async k=>{const g=cfg.g?.[k];if(!g)return;try{await fetch(API+'/gists/'+g.id,{method:'DELETE',headers:{Authorization:'Bearer '+cfg.token}})}catch(e){}cfg.g={...cfg.g,[k]:null};LS.set('cfg',cfg)};
let gt=0;const feeds=async()=>{if(demo||!synced()||!cfg.g)return;clearTimeout(feeds.t);if(Date.now()-gt<60000){feeds.t=setTimeout(feeds,61000);return}gt=Date.now();for(const k in GF){const g=cfg.g[k];if(!g)continue;const t=gtext(k);if(!t||gsent[k]===t)continue;try{await gh('/gists/'+g.id,{method:'PATCH',body:JSON.stringify({files:{[GF[k][0]]:{content:t}}})});gsent[k]=t}catch(e){if(e.status==404){cfg.g[k]=null;LS.set('cfg',cfg)}}}};setTimeout(feeds,9000);
const FLOW=()=>`name: Planner
on:
  issues:
    types: [opened]
  push:
    paths: [INBOX.md]
  schedule:
    - cron: '20 3,10,16 * * *'
  workflow_dispatch:
permissions:
  contents: write
  issues: write
concurrency:
  group: planner
jobs:
  planner:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          repository: ${CODE()}
          persist-credentials: false
      - run: node connect/run.js
        env:
          GH_TOKEN: \${{ github.token }}
`,CODE=()=>{const o=/^([\w-]+)\.github\.io$/.exec(location.hostname)?.[1];return o?`${o}/${location.pathname.split('/').filter(Boolean)[0]||o+'.github.io'}`:'cf028/planner'};
// ---------- setup and settings
const css=document.createElement('style');css.textContent=`#hs{position:fixed;inset:0;z-index:99;background:var(--bg);color:var(--ink);overflow:auto;padding:max(24px,env(safe-area-inset-top)) 18px 60px}#hs>div{max-width:620px;margin:auto}#hs h1{font-size:34px;font-weight:800;margin:10px 0 6px}#hs h2{margin:30px 0 6px}#hs p,#hs li{line-height:1.5}#hs ol{padding-left:22px;margin:8px 0 14px}#hs li{margin:6px 0}#hs label.t{display:block;font-weight:700;margin:12px 0}#hs label.t input{display:block;width:100%;margin-top:5px}#hs [data-st]{min-height:24px;font-weight:700}#hs .d{display:grid;place-items:center;text-align:center;min-height:120px;border:3px dashed var(--mut);border-radius:20px;background:var(--field);position:relative;padding:14px;margin:14px 0}#hs .d input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}#hs .d:focus-within{border-color:var(--act)}#hs a{color:inherit;font-weight:700}#hsl{display:block;margin:0 auto 40px}`;document.head.append(css);
const B=(a,t,p='')=>`<button class="b ${p}" type="button" data-h="${a}">${t}</button>`;
let ask2=null;
// start.js calls these: load a new plan (or the sample, which is never saved), and open this panel
window.PLH={load(d,isDemo){const was=!!docs,oldk=docs&&!demo?Object.keys(docs):[];if(!valid({docs:d}))return false;if(isDemo&&docs&&!demo){clearTimeout(timer);LS.set('docs',docs);LS.set('q',queue)}demo=!!isDemo;docs=copy(d);document.documentElement.classList.toggle('demo',demo);if(!demo&&synced()){queue=[...[...new Set([...oldk,...Object.keys(remote||{})])].filter(p=>!(p in docs)).map(p=>({p,del:1})),...Object.entries(docs).map(([p,d])=>({p,d,set:1}))];push()}if(was)for(const k of['weeks','state','desk','money','checkins'])emit();open();return true},panel:f=>panel(f),hasKey:()=>!!cfg.key,synced,share,unshare,link,sharing:()=>!!(cfg.share&&synced()),google:()=>cfg.gid||'',docs:()=>copy(docs||{}),has:()=>!!docs&&!demo,own:()=>!!LS.get('docs',null),isDemo:()=>demo};
function panel(focus){let e=document.getElementById('hs');if(!e){e=document.createElement('div');e.id='hs';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Site settings');document.body.append(e)}
 const own=/^([\w-]+)\.github\.io$/.exec(location.hostname)?.[1]||'';
 e.innerHTML=`<div><h1>${docs?'Site settings':'Open a plan you already have'}</h1><p data-st role="status">${esc(state)}</p>${docs?B('close','Back to the island','p'):`${B('back','Back')}<p>Plans are never stored in this website's code. Bring yours in once and this browser remembers it.</p><label class="d"><span><b>Drop your planner backup here, or tap to choose</b><br>The file is called planner-backup.json</span><input type="file" accept=".json,application/json" data-in="file"></label>`}
 <h2>${docs?'Use it on every device':'Or open it from your private repo'}</h2>${synced()?`<p>Syncing with <b>${esc(cfg.repo)}</b>.</p>${B('sync','Sync now')} ${B('off','Stop syncing here')}`:`<ol><li><a target="_blank" rel="noopener" href="https://github.com/new?name=planner-data&visibility=private&description=My+planner+data">Make a private repo</a> called planner-data. Skip this if you have it.</li><li><a target="_blank" rel="noopener" href="https://github.com/settings/personal-access-tokens/new?name=Planner+sync&description=Lets+my+planner+save+to+planner-data&expires_in=366&contents=write&gists=write">Make a token</a>. Choose "Only select repositories", then planner-data. Under Repository permissions, set Contents to read and write. Under Account permissions, set Gists to read and write if you want calendar and island links.</li><li>Paste it here. It stays in this browser.</li></ol><label class="t">Private repo<input data-in="repo" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(cfg.repo||(own?own+'/planner-data':''))}" placeholder="yourname/planner-data"></label><label class="t">GitHub token<input data-in="token" type="password" autocomplete="off" placeholder="github_pat_"></label>${ask2?`<p><b>That repo already has a planner. Which one do you want to keep?</b></p>${B('theirs','The one in the repo','p')} ${B('mine','The one in this browser')}`:B('on','Connect',docs?'':'p')}`}
 ${docs?`<h2>Claude on this site</h2><p>Optional. The school desk, syllabus reader and question writer need a Claude API key. Everything else works without one. API use is billed separately from a Claude subscription, so set a monthly limit in the Console first. The key stays in this browser.</p>${cfg.key?`<p>A key is saved.</p>${B('nokey','Remove it')}`:`<label class="t">Claude API key<input data-in="key" type="password" autocomplete="off" placeholder="sk-ant-"></label>${B('key','Save key')} <a target="_blank" rel="noopener" href="https://platform.claude.com/settings/keys">Get a key</a>`}
 <h2>Meta glasses, Muse and other assistants</h2>${synced()?`<p>Your planner can keep a plain page in <b>${esc(cfg.repo)}</b> that an assistant reads out, and take your spoken changes back. It holds your tasks, meals, workouts, supplements and calendar events, so only connect assistants you trust with those.</p>${cfg.share?`<p>On. TODAY.md updates as you use the planner.</p><ol><li><a target="_blank" rel="noopener" href="https://github.com/${esc(cfg.repo)}/new/main?filename=.github/workflows/planner.yml&value=${encodeURIComponent(FLOW())}">Add the helper</a> to that repo and press Commit changes. It carries out what you say. Do this once.</li><li>In the Meta AI app, open Settings, then Connectors, and connect GitHub. Choose only this repo.</li><li>Tell Muse: "My planner is the GitHub repo ${esc(cfg.repo)}. Read MUSE.md and follow it whenever I ask about my plan."</li></ol>${B('shareoff','Turn it off')}`:B('share','Turn it on')}`:'<p>Connect a private repo above first. "Talk to it" at the top of the page already works through any glasses or earbuds.</p>'}
 ${window.PLConfig?.googleClientId?'':`<h2>Google Calendar</h2><p>Calendar files work without this. To sync directly, <a target="_blank" rel="noopener" href="https://github.com/${esc(CODE())}/blob/main/docs/CALENDAR.md">make a free Google client ID</a> and paste it here.</p><label class="t">Google client ID<input data-in="gid" autocomplete="off" spellcheck="false" value="${esc(cfg.gid||'')}" placeholder="1234-abc.apps.googleusercontent.com"></label>${B('gid','Save')}`}
 <h2>Backup</h2><p>Download everything as one file, or bring a backup in. Bringing one in replaces what is here.</p>${B('save','Download a backup')}<label class="d" style="min-height:80px"><span><b>Bring in a backup</b></span><input type="file" accept=".json,application/json" data-in="file"></label><h2>Start over</h2><p>Download a backup first if you might want this plan again.</p>${B('fresh','Make a new plan')}<h2>Shared computer?</h2>${B('wipe','Remove my plan and keys from this browser')}`:''}</div>`;
 if(focus=='key')e.querySelector('[data-in=key]')?.focus()}
const val=n=>(document.querySelector(`#hs [data-in=${n}]`)?.value||'').trim(),open=()=>{keep();ready();emit()},shut=()=>document.getElementById('hs')?.remove();
async function connect(){const c={repo:val('repo').replace(/^https:\/\/github\.com\/|\.git$|\/$/g,''),token:val('token')};if(!/^[\w.-]+\/[\w.-]+$/.test(c.repo)||!c.token)return note('Fill in the repo, like yourname/planner-data, and the token.');note('Connecting.');
 try{const r=await gh('/repos/'+c.repo,{token:c.token});if(!r.private)return note('That repo is public, so anyone could read your plan. Make it private first.');const x=await read(c);if(!x&&!docs)return note('That repo has no planner in it yet. Bring in your backup file first, then connect.');if(x&&docs){ask2={c,x};panel();note('Connected. One choice left.');const t=document.querySelector('#hs [data-in=token]');if(t)t.value=c.token;return}join(c,x,!x)}catch(e){note(why(e))}}
function join(c,x,mine){ask2=null;cfg={...cfg,...c};LS.set('cfg',cfg);sha=x?.sha||null;remote=x?.docs||{};if(mine){queue=Object.entries(docs).map(([p,d])=>({p,d,set:1}))}else{queue=[];docs=x.docs}open();state=mine?'Saving.':'Saved to your private repo.';panel();if(mine)push()}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-h]');if(!b)return;const a=b.dataset.h;
 if(a=='open')panel();if(a=='close')shut();if(a=='back'){shut();window.PLStart?.show()}if(a=='fresh'){shut();window.PLStart?.form()}if(a=='on')connect();if(a=='theirs')join(ask2.c,ask2.x,false);if(a=='mine')join(ask2.c,ask2.x,true);if(a=='sync'){note('Syncing.');push();pull()}
 if(a=='off'){if(queue.length&&!confirm('Some changes have not reached GitHub yet. Stop anyway? They stay in this browser.'))return;delete cfg.token;LS.set('cfg',cfg);queue=[];keep();state='Not syncing. This browser keeps its own copy.';panel()}
 if(a=='key'){const k=val('key');if(!/^sk-ant-/.test(k))return note('A Claude key starts with sk-ant-.');cfg.key=k;LS.set('cfg',cfg);state='Key saved.';panel()}
 if(a=='share'||a=='shareoff'){cfg.share=a=='share';LS.set('cfg',cfg);wrote=0;state=cfg.share?'On. Follow the steps below.':'Off. You can delete TODAY.md, MUSE.md and the helper from your repo.';panel();side()}
 if(a=='gid'){const g=val('gid');if(g&&!/^[\w-]+\.apps\.googleusercontent\.com$/.test(g))return note('A client ID ends in .apps.googleusercontent.com.');cfg.gid=g;LS.set('cfg',cfg);state='Saved. Connect it on the Plan page.';panel()}
 if(a=='nokey'){delete cfg.key;LS.set('cfg',cfg);state='Key removed.';panel()}
 if(a=='save'){const u=URL.createObjectURL(new Blob([JSON.stringify({v:1,docs},null,1)],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download='planner-backup.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
 if(a=='wipe'&&confirm('Remove your plan, token and key from this browser? Anything not synced or backed up is lost.')){for(const k of['cfg','docs','q'])localStorage.removeItem('pl.'+k);location.reload()}});
document.addEventListener('change',async e=>{if(e.target.dataset?.in!='file')return;const f=e.target.files[0];e.target.value='';if(!f)return;let x;try{x=JSON.parse(await f.text())}catch(_){}if(!valid(x))return note('That is not a planner backup.');if(docs&&!confirm('Replace the plan here with this backup?'))return;const was=!!docs;docs=x.docs;if(synced()){queue=[...Object.keys(remote||{}).filter(p=>!(p in docs)).map(p=>({p,del:1})),...Object.entries(docs).map(([p,d])=>({p,d,set:1}))];push()}open();if(was){state='Backup loaded.';panel()}else shut()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&docs)shut()});
addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='hsl';b.className='lk';b.dataset.h='open';b.textContent='Site settings';document.getElementById('m').after(b);if(docs){ready();pull().then(()=>{if(queue.length)push()})}else window.PLStart?.show()});
})();
