const $ = i => document.getElementById(i), send = m => new Promise(r => chrome.runtime.sendMessage(m, x => r(x?.run || null)));
const WAIT = 60; let run = null;
async function draw() {
  $('on').hidden = !run; $('off').hidden = !!run;
  if (!run) { const { cfg } = await chrome.storage.local.get('cfg'); $('what').textContent = (cfg?.mode || 'allow') === 'allow' ? 'Only the planner and your study sites will open.' : 'Your distracting sites will not open.'; return; }
  const s = Math.max(0, Math.ceil((run.until - Date.now()) / 1000)); if (!s) { run = null; return draw(); }
  $('t').textContent = run.t || 'Focusing'; $('clk').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const w = run.ask ? Math.max(0, WAIT - Math.floor((Date.now() - run.ask) / 1000)) : 0;
  $('wait').textContent = run.ask && w ? `You can stop in ${w} second${w === 1 ? '' : 's'}, if you still want to.` : '';
  $('keep').hidden = !run.ask; $('end').hidden = !!(run.ask && w); $('end').textContent = run.ask ? 'End it now' : 'End early';
}
document.querySelectorAll('[data-m]').forEach(b => b.onclick = async () => { run = await send({ do: 'start', until: Date.now() + b.dataset.m * 60000, firm: true }); draw(); });
$('end').onclick = async () => { run = await send({ do: run.firm && !run.ask ? 'ask' : 'stop' }); draw(); };
$('keep').onclick = async () => { run = await send({ do: 'keep' }); draw(); };
$('home').onclick = async () => { const t = (await chrome.tabs.query({})).find(t => (t.url || '').startsWith(HOME)); t ? (await chrome.tabs.update(t.id, { active: true }), chrome.windows.update(t.windowId, { focused: true })) : chrome.tabs.create({ url: HOME }); window.close(); };
$('opt').onclick = () => chrome.runtime.openOptionsPage();
send({ do: 'status' }).then(r => { run = r; draw(); setInterval(draw, 500); });
