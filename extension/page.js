// Runs only on the planner's own address. It passes start and stop between the page and the extension.
const tell = run => window.postMessage({ island: 'ext', on: !!run, until: run?.until || 0 }, location.origin);
const ask = m => { try { chrome.runtime.sendMessage(m, r => { if (!chrome.runtime.lastError) tell(r?.run); }); } catch { /* the extension was reloaded */ } };
window.addEventListener('message', e => {
  if (e.source !== window || e.origin !== location.origin || e.data?.island !== 'page') return;
  const { do: d, until, firm, t } = e.data;
  if (d === 'hi') ask({ do: 'status' });
  if (d === 'start') ask({ do: 'start', until: +until, firm: !!firm, t: String(t || '') });
  if (d === 'stop') ask({ do: 'stop' });
});
ask({ do: 'status' });
