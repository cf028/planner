const $ = i => document.getElementById(i); let cfg, locked = false;
const store = () => chrome.storage.local.set({ cfg });
function draw() {
  document.querySelectorAll('[name=mode]').forEach(r => { r.checked = r.value === cfg.mode; r.disabled = locked; });
  $('lt').textContent = cfg.mode === 'allow' ? 'Study sites' : 'Distracting sites';
  $('n').placeholder = cfg.mode === 'allow' ? 'canvas.yourschool.edu' : 'news.example.com';
  $('l').replaceChildren(...cfg[cfg.mode].map(s => { const li = document.createElement('li'), b = document.createElement('button'); li.textContent = s; if (s !== clean(HOME)) { b.textContent = '\u00d7'; b.setAttribute('aria-label', 'Remove ' + s); b.disabled = locked; b.onclick = () => { cfg[cfg.mode] = cfg[cfg.mode].filter(x => x !== s); store(); draw(); }; li.append(b); } else li.style.paddingRight = '14px'; return li; }));
  $('f').querySelector('button').disabled = $('n').disabled = locked; if (locked) $('m').textContent = 'You are focusing now, so the list is locked until you finish.';
}
document.querySelectorAll('[name=mode]').forEach(r => r.onchange = () => { cfg.mode = r.value; store(); draw(); });
$('f').onsubmit = e => { e.preventDefault(); const s = clean($('n').value); if (!s) return void ($('m').textContent = 'That does not look like a site. Try something like library.edu.'); if (!cfg[cfg.mode].includes(s)) cfg[cfg.mode] = [...cfg[cfg.mode], s]; $('n').value = ''; $('m').textContent = `Added ${s}.`; store(); draw(); };
chrome.storage.local.get(['cfg', 'run']).then(x => { cfg = { ...DEFAULTS, ...x.cfg }; locked = !!x.run && x.run.until > Date.now(); draw(); });
