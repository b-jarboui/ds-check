window.__ytUp = async (ID) => {
const sleep = ms => new Promise(r => setTimeout(r, ms)), log = [];
let base = 'https://b-jarboui.github.io/ds-video-staging/'; let mr = await fetch(base + ID + '.meta.json', { cache: 'no-store' });
if (!mr.ok) { base = 'https://b-jarboui.github.io/ds-video-staging-2/'; mr = await fetch(base + ID + '.meta.json', { cache: 'no-store' }); }
const M = await mr.json();
history.pushState({}, '', '/channel/UCr9N1dZgYEJJ3hv57AV5r_Q/videos'); window.dispatchEvent(new PopStateEvent('popstate')); await sleep(2500);
history.pushState({}, '', '/channel/UCr9N1dZgYEJJ3hv57AV5r_Q/videos/upload?d=ud'); window.dispatchEvent(new PopStateEvent('popstate')); await sleep(3000);
const man = await (await fetch(base + ID + '.json', { cache: 'no-store' })).json();
const blobs = []; for (const p of man.parts) { let r = null; for (let k = 0; k < 3 && !(r && r.ok); k++) { try { r = await fetch(base + p, { cache: 'no-store' }); } catch (e) { await sleep(3000); } } if (!r || !r.ok) throw new Error('part ' + p); blobs.push(await r.blob()); }
const file = new File(blobs, ID.replace(/R$/, '') + '.mp4', { type: 'video/mp4' }); if (file.size !== man.size) throw new Error('size mismatch');
const input = document.querySelector('input[type="file"]'); if (!input) throw new Error('no upload dialog');
const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
for (let i = 0; i < 60 && !document.querySelector('ytcp-uploads-dialog #textbox'); i++) await sleep(500);
await sleep(4000);
const D = () => document.querySelector('ytcp-uploads-dialog');
if (/Limite quotidienne|daily upload limit/i.test(D()?.innerText || '')) { window.__ytLast = ID + ' LIMIT'; return window.__ytLast; }
const boxes = [...document.querySelectorAll('ytcp-uploads-dialog #textbox')];
const setBox = (el, txt) => { el.focus(); document.execCommand('selectAll', false, null); document.execCommand('insertText', false, txt); };
setBox(boxes[0], M.title); await sleep(400); setBox(boxes[1], M.desc); await sleep(600);
const chap = ID.split('.').slice(0, 2).join('.'); let sp = null, pd = null;
for (let t = 0; t < 3 && !sp; t++) { D().querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger')?.click();
  for (let i = 0; i < 12 && !sp; i++) { await sleep(500); pd = document.querySelector('ytcp-playlist-dialog'); sp = [...(pd?.querySelectorAll('span') || [])].find(e => (e.textContent || '').startsWith('Chapter ' + chap + ' ') && e.offsetParent); } }
const cb = sp?.closest('label')?.querySelector('ytcp-checkbox-lit');
if (cb && cb.querySelector('[aria-checked]')?.getAttribute('aria-checked') !== 'true') cb.click(); await sleep(600);
if (pd) [...pd.querySelectorAll('ytcp-button')].find(b => /^OK$/i.test(b.innerText.trim()) && b.offsetParent)?.click(); await sleep(1000);
log.push(cb ? 'PL' : 'NOPL');
document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.click(); await sleep(500);
document.querySelector('ytcp-uploads-dialog #toggle-button')?.click(); await sleep(1500);
const ti = document.querySelector('#tags-container input');
if (ti && M.tags.length) { ti.focus(); ti.value = M.tags.join(', ') + ','; ti.dispatchEvent(new Event('input', { bubbles: true })); await sleep(300); ti.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true })); await sleep(800); }
for (let k = 0; k < 3; k++) { document.querySelector('#next-button')?.click(); await sleep(2000); }
document.querySelector('tp-yt-paper-radio-button[name="PUBLIC"]')?.click(); await sleep(1000);
const link = ((D()?.innerText || '').match(/https:\/\/youtu\.be\/[\w-]+/) || [''])[0];
window.__ytLast = ID + ' ' + link + ' ' + log.join(' ');
for (let i = 0; i < 300 && /Importation|Uploading/.test(document.querySelector('ytcp-video-upload-progress')?.innerText || ''); i++) await sleep(2000);
document.querySelector('#done-button')?.click(); await sleep(6000);
window.__ytLast += ' DONE'; return window.__ytLast; };
window.__ytGo = async (id) => { const s = ms => new Promise(r => setTimeout(r, ms)); const close = () => [...document.querySelectorAll('ytcp-button, button')].filter(b => /^(Fermer|Close)$/i.test(b.innerText.trim()) && b.offsetParent).forEach(b => b.click()); close(); await s(1500);
  let r = await window.__ytUp(id); for (let i = 0; i < 10; i++) { if ([...document.querySelectorAll('ytcp-button, button')].filter(b => /^(Publier quand même|Publish anyway)$/i.test(b.innerText.trim()) && b.offsetParent).map(b => (b.click(), 1)).length) { r += ' PUBANYWAY'; break; } await s(1500); } await s(6000); close();
  window.__ytLast = r + ' END'; return window.__ytLast; };
'defs loaded';
