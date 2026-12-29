const $ = i => document.getElementById(i), q = new URLSearchParams(location.search), u = q.get('u') || '', site = host(u);
const send = m => new Promise(r => chrome.runtime.sendMessage(m, x => r(x?.run || null)));
const safe = /^https?:\/\//.test(u); let run = null, t0 = 0;
function draw() {
  const s = run ? Math.ceil((run.until - Date.now()) / 1000) : 0, on = s > 0;
  $('h').textContent = on ? 'Not now' : 'You made it';
  $('p').textContent = on ? `${site || 'This site'} can wait.${q.get('kept') ? ' Its tab is still open, just as you left it.' : ''}` : `${site || 'The site'} is open again.`;
  $('c').textContent = on ? `${run.t ? run.t + '. ' : ''}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} to go` : '';
  $('open').hidden = on || !safe; $('need').hidden = !on || !site;
  // A short wait is enough to notice you were drifting.
  if (t0) { const w = 10 - Math.floor((Date.now() - t0) / 1000); $('need').textContent = w > 0 ? `Opening ${site} in ${w}. Tap to cancel` : `Opening ${site}`; if (w <= 0) { t0 = 0; send({ do: 'extra', host: site }).then(back); } }
}
// If the site is already open in another tab, go there and close this page.
async function back() {
  const t = q.get('kept') && (await chrome.tabs.query({})).find(t => t.url === u), me = await chrome.tabs.getCurrent();
  if (!t) return location.replace(u);
  await chrome.tabs.update(t.id, { active: true }); if (me) chrome.tabs.remove(me.id);
}
$('need').onclick = () => { t0 = t0 ? 0 : Date.now(); if (!t0) $('need').textContent = 'I need this site for my work'; draw(); };
$('open').onclick = back;
$('home').onclick = async () => { const t = (await chrome.tabs.query({})).find(t => (t.url || '').startsWith(HOME)); if (!t) return location.replace(HOME); await chrome.tabs.update(t.id, { active: true }); chrome.windows.update(t.windowId, { focused: true }); };
const get = () => send({ do: 'status' }).then(r => { run = r; draw(); }); get(); setInterval(draw, 500); setInterval(get, 5000);
