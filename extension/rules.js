// What counts as allowed. Shared by the background script, the popup and the settings page.
const HOME = 'https://cf028.github.io/planner/';
const STUDY = ['cf028.github.io/planner', 'docs.google.com', 'drive.google.com', 'classroom.google.com', 'accounts.google.com', 'instructure.com', 'login.microsoftonline.com', 'overleaf.com', 'wolframalpha.com', 'desmos.com', 'jstor.org', 'scholar.google.com', 'google.com/search'];
const NOISE = ['youtube.com', 'instagram.com', 'tiktok.com', 'x.com', 'twitter.com', 'facebook.com', 'reddit.com', 'snapchat.com', 'pinterest.com', 'netflix.com', 'hulu.com', 'disneyplus.com', 'primevideo.com', 'twitch.tv', 'discord.com', 'threads.net', 'tumblr.com'];
const DEFAULTS = { mode: 'allow', allow: STUDY, block: NOISE };

// "https://www.site.com/a/b?x" and "site.com/a" both become "site.com/a"
function clean(s) {
  s = String(s || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+(:\d+)?(\/[^\s]*)?$/.test(s) || /^localhost(:\d+)?(\/[^\s]*)?$/.test(s) ? s : '';
}
function hit(url, entry) {
  const i = entry.indexOf('/'), host = i < 0 ? entry : entry.slice(0, i), path = i < 0 ? '' : entry.slice(i);
  const h = url.host.replace(/^www\./, '');
  if (h !== host && !h.endsWith('.' + host)) return false;
  return !path || url.pathname.toLowerCase() === path || url.pathname.toLowerCase().startsWith(path + '/');
}
function allowed(href, cfg, session) {
  let u; try { u = new URL(href); } catch { return true; }
  if (!/^https?:$/.test(u.protocol)) return true;               // new tab, settings, this extension
  if (hit(u, clean(HOME))) return true;
  if ((session.extra || []).some(e => hit(u, e))) return true;
  return cfg.mode === 'block' ? !cfg.block.some(e => hit(u, e)) : cfg.allow.some(e => hit(u, e));
}
const host = href => { try { return new URL(href).host.replace(/^www\./, ''); } catch { return ''; } };
if (typeof module !== 'undefined') module.exports = { clean, hit, allowed, host, DEFAULTS, HOME };
