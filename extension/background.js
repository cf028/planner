importScripts('rules.js');
// The session lives in storage, because the browser may stop this script at any time.
const MAX = 4 * 60 * 60 * 1000;
const getCfg = async () => ({ ...DEFAULTS, ...(await chrome.storage.local.get('cfg')).cfg });
const getRun = async () => { const { run } = await chrome.storage.local.get('run'); return run && run.until > Date.now() ? run : null; };
const page = u => chrome.runtime.getURL('blocked.html') + '?u=' + encodeURIComponent(u);
const isWall = u => (u || '').startsWith(chrome.runtime.getURL('blocked.html'));

async function badge() {
  const run = await getRun();
  chrome.action.setBadgeBackgroundColor({ color: '#cf3f1c' });
  chrome.action.setBadgeText({ text: run ? String(Math.ceil((run.until - Date.now()) / 60000)) : '' });
}
async function start({ until, firm, t }) {
  const now = Date.now(), old = await getRun();
  until = Math.min(+until || 0, now + MAX);
  if (until <= now) return null;
  const run = { until, firm: !!firm, t: String(t || '').slice(0, 80), at: old?.at || now, extra: old?.extra || [], ask: 0 };
  await chrome.storage.local.set({ run });
  chrome.alarms.create('end', { when: until });
  chrome.alarms.create('badge', { periodInMinutes: 1 });
  await badge(); await sweep(); return run;
}
async function stop() {
  await chrome.storage.local.remove('run');
  chrome.alarms.clear('end'); chrome.alarms.clear('badge'); await badge();
}
// A page that tries to load in a tab is replaced, because there is nothing in it to lose yet.
async function onLoad(id, url) {
  const run = await getRun(); if (!run || allowed(url, await getCfg(), run)) return;
  await chrome.tabs.update(id, { url: page(url) }).catch(() => {});
}
// A tab that was already open is left exactly as it was. You are moved off it instead.
async function onShow(tab) {
  if (!tab?.url || isWall(tab.url)) return;
  const run = await getRun(); if (!run || allowed(tab.url, await getCfg(), run)) return;
  const wall = (await chrome.tabs.query({ windowId: tab.windowId })).find(t => isWall(t.url));
  const url = page(tab.url) + '&kept=1';
  const go = () => wall ? chrome.tabs.update(wall.id, { url, active: true }) : chrome.tabs.create({ windowId: tab.windowId, url });
  // Chrome refuses tab changes while a tab is being dragged, so try again shortly.
  try { await go(); } catch { setTimeout(() => go().catch(() => {}), 400); }
}
async function sweep() { for (const t of await chrome.tabs.query({ active: true })) await onShow(t); }

// Background tabs are left alone until someone opens them.
chrome.tabs.onUpdated.addListener((id, info, tab) => { if (info.url && tab.active && !isWall(info.url)) onLoad(id, info.url); });
chrome.tabs.onActivated.addListener(async ({ tabId }) => onShow(await chrome.tabs.get(tabId).catch(() => null)));
chrome.windows.onFocusChanged.addListener(async w => { if (w > 0) for (const t of await chrome.tabs.query({ windowId: w, active: true })) await onShow(t); });
chrome.alarms.onAlarm.addListener(async a => { if (a.name === 'end' && !(await getRun())) return stop(); badge(); });
chrome.runtime.onStartup.addListener(async () => { (await getRun()) ? badge() : stop(); });
chrome.runtime.onInstalled.addListener(badge);

chrome.runtime.onMessage.addListener((m, from, reply) => {
  (async () => {
    // The planner page may only start, stop or ask. Everything else is for this extension's own pages.
    const own = (from.url || '').startsWith(chrome.runtime.getURL(''));
    let run = await getRun();
    if (m.do === 'start') run = await start(m);
    else if (m.do === 'stop') { await stop(); run = null; }
    else if (own && run && m.do === 'ask') { run.ask = Date.now(); await chrome.storage.local.set({ run }); }
    else if (own && run && m.do === 'keep') { run.ask = 0; await chrome.storage.local.set({ run }); }
    else if (own && run && m.do === 'extra' && clean(m.host)) { run.extra = [...run.extra, clean(m.host)]; await chrome.storage.local.set({ run }); }
    reply({ run, now: Date.now() });
  })();
  return true;
});
