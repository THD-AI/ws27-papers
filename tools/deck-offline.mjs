// Builds the talk as ONE offline HTML file for presenting: every build
// pre-drawn as SVG, the three typefaces and the house drawing embedded, no
// network and no server. Double-click it, press F11, then Right / Left.
// P opens the presenter mode (the Quantum talk's, talks/quantum/v6/player.html):
// this window shows the page now, the next one, the clock and the notes, with
// the words for this build marked; a second window shows the slide, nothing else.
//   node tools/deck-offline.mjs [renovate] [--site]
// Writes .shots/deck/<talk>-v2/<talk>-talk.html. slides2.js is the only deck;
// --v2 is still accepted and changes nothing (v1 is under the tag
// archive/renovate-deck-v1).
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { startServer } from './serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(ROOT, 'package.json'));
const puppeteer = require('puppeteer-core');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const talk = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renovate';
const OUT = join(ROOT, '.shots', 'deck', `${talk}-v2`);
mkdirSync(OUT, { recursive: true });

// 1. The fonts: the same request the deck makes, only the latin subsets, inlined.
const html0 = readFileSync(join(ROOT, 'talks', talk, 'index.html'), 'utf8');
const cssUrl = html0.match(/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/)[1].replace(/&amp;/g, '&');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const css = await (await fetch(cssUrl, { headers: { 'user-agent': UA } })).text();
const blocks = css.split('/* ').slice(1).filter((b) => /^(latin|latin-ext) \*\//.test(b));
const cache = new Map();
let fontCss = '';
for (const b of blocks) {
  const url = b.match(/url\((https:[^)]+)\)/)[1];
  if (!cache.has(url)) cache.set(url, Buffer.from(await (await fetch(url)).arrayBuffer()).toString('base64'));
  fontCss += b.slice(b.indexOf('*/') + 2).replace(url, `data:font/woff2;base64,${cache.get(url)}`) + '\n';
}

// 2. Every page drawn once, in the deck's own print mode.
const { server, port } = await startServer(ROOT, 0);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
await page.goto(`http://localhost:${port}/talks/${talk}/index.html?print=1`, { waitUntil: 'networkidle0' });
await page.waitForFunction('window.__deck && window.__deck.ready', { timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
const pages = await page.evaluate(async () => {
  const { SLIDES } = await import('./slides2.js');
  const els = [...document.querySelectorAll('.page')];
  return window.__deck.pages.map((p, i) => {
    const s = SLIDES[p.slide];
    return {
      svg: els[i].querySelector('svg').outerHTML,
      n: s.backup || (s.end ? 'end' : `${s.n}`),
      build: p.build + 1, builds: s.builds,
      click: (s.clicks || [])[p.build] || '',
      start: s.start || '',
      // the whole slide's notes on every build; the presenter marks this build's part
      notes: s.notes || '',
      b: p.build, main: !s.backup && !s.end,
    };
  });
});
await browser.close();
server.close();

// 3. Each drawing (and the Virgil face) once, as a data URI the pages point
// to at show time. The deck draws from its article's art. (The Quantum talk is
// built by tools/qtalk-site.mjs.)
const PREFIXES = [[`../../articles/${talk}/art/`, join(ROOT, 'articles', talk, 'art')]];
const MIME = { png: 'image/png', woff2: 'font/woff2' };
const ART = {};
for (const p of pages) {
  for (const [prefix, dir] of PREFIXES) {
    p.svg = p.svg.split(prefix).map((part, i) => {
      if (i === 0) return part;
      const m = part.match(/^[\w.-]+\.(png|woff2)/);
      if (!m) return prefix + part;
      const f = m[0];
      if (!ART[f]) ART[f] = `data:${MIME[m[1]]};base64,${readFileSync(join(dir, f)).toString('base64')}`;
      return `%ART:${f}%` + part.slice(f.length);
    }).join('');
  }
}

const doc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Renovate, don’t repaint: the talk</title>
<style>
${fontCss}
html, body { margin: 0; height: 100%; background: #111214; overflow: hidden; }
#stage { position: fixed; inset: 0; }
#slide { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; background: #FBFBFC; transform-origin: center center; }
#slide svg { display: block; width: 1920px; height: 1080px; }
#slide a { cursor: pointer; }
#notes { position: fixed; left: 0; right: 0; bottom: 0; max-height: 36vh; overflow: auto; background: #FBFBFC; color: #15171C;
  font: 19px/1.5 'Libre Franklin', Arial, sans-serif; padding: 14px 28px; box-shadow: 0 -1px 0 #DADDE3; }
#notes .where { color: #5C6370; font-size: 15px; }
/* in full screen the room sees the screen: the notes never show there */
body.full #notes { display: none !important; }
/* the window the room sees in presenter mode: the slide, nothing else */
body.audience #notes { display: none !important; }
#notes .keys, #pnotes .keys { font-weight: 600; color: #5C6370; }
#notes .seg.now { background: #EEF0F3; }

/* presenter mode, this window: the page now, the next one, the time, the words */
#console { display: none; position: fixed; inset: 0; background: #111214; color: #FBFBFC; font-family: 'Libre Franklin', Arial, sans-serif;
  grid-template-columns: 1.7fr 1fr; grid-template-rows: minmax(0, 1fr) 40vh; gap: 16px; padding: 16px; box-sizing: border-box; }
body.presenter #console { display: grid; }
body.presenter #stage, body.presenter #notes { display: none !important; }
.frame { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #FBFBFC; overflow: hidden; }
.frame svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#now { display: flex; align-items: center; justify-content: center; min-height: 0; }
#now .frame { width: min(100%, calc((60vh - 32px) * 16 / 9)); }
#side { display: flex; flex-direction: column; gap: 14px; min-height: 0; overflow: auto; }
#side .k { color: #8A9099; font-size: 13px; margin-bottom: 6px; }
#next .end { aspect-ratio: 16 / 9; border: 1px dashed #3A3D44; display: grid; place-items: center; color: #8A9099; font-size: 15px; }
#time { font: 500 48px 'JetBrains Mono', monospace; line-height: 1; }
#time.late { color: #E0896B; }
#where { font: 15px 'JetBrains Mono', monospace; color: #B9BEC8; }
#where.late { color: #E0896B; }
#side button { font: 14px 'Libre Franklin', Arial, sans-serif; color: #D5D9E0; background: #1E2026; border: 1px solid #2C2F36; border-radius: 6px; padding: 8px 14px; cursor: pointer; }
#side button:hover { background: #2A2D34; }
#side .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
#pnotes { grid-column: 1 / -1; background: #FBFBFC; color: #15171C; font: 24px/1.45 'Libre Franklin', Arial, sans-serif; padding: 16px 28px; overflow: auto; }
#pnotes p { margin: 0 0 6px; }
#pnotes .keys { font-size: 20px; margin-bottom: 12px; }
#pnotes .seg { color: #9AA0AA; padding: 4px 0 4px 14px; border-left: 5px solid transparent; }
#pnotes .seg.now { color: #15171C; border-left-color: #1F7A54; }
#pnotes b { font-weight: 700; color: #1F7A54; }
#pnotes .seg:not(.now) b { color: inherit; }
</style>
</head>
<body>
<div id="stage"><div id="slide"></div></div>
<aside id="notes" hidden></aside>
<section id="console">
  <div id="now"><div class="frame" id="pnow"></div></div>
  <div id="side">
    <div><div class="k">Next</div><div id="next"></div></div>
    <div><div class="k">Time, of 10:00</div><div id="time">0:00</div></div>
    <div id="where"></div>
    <div class="row"><button id="bprev">Back</button><button id="bnext">Next</button><button id="breset">Restart the clock</button><button id="bwin">Open the slide window again</button><button id="bexit">End presenter mode</button></div>
  </div>
  <div id="pnotes"></div>
</section>
<script>
var PAGES = ${JSON.stringify(pages)};
var ART = ${JSON.stringify(ART)};
var slide = document.getElementById('slide'), notes = document.getElementById('notes');
var n = Math.max(0, Math.min(PAGES.length - 1, (parseInt((location.hash || '').slice(1), 10) || 1) - 1));
var AUDIENCE = /[?&]audience\\b/.test(location.search);
if (AUDIENCE) document.body.classList.add('audience', 'clean');
var win = null, chan = null, t0 = null;
function art(k) { return PAGES[k].svg.replace(/%ART:([^%]+)%/g, function (m, f) { return ART[f]; }); }
function where(p, k) {
  return 'Page ' + (k + 1) + ' of ' + PAGES.length + ', slide ' + p.n + ', build ' + p.build + ' of ' + p.builds
    + (p.start ? ', starts at ' + p.start : '') + (p.click ? ': ' + p.click : '');
}
// the slide's notes, with the words for this build marked
function words(p) { return p.notes.replace('class="seg" data-b="' + p.b + '"', 'class="seg now" data-b="' + p.b + '"'); }
function fit() { var k = Math.min(innerWidth / 1920, innerHeight / 1080); slide.style.transform = 'translate(-50%, -50%) scale(' + k + ')'; }
function show(k, quiet) {
  n = Math.max(0, Math.min(PAGES.length - 1, k));
  var p = PAGES[n];
  slide.innerHTML = art(n);
  notes.innerHTML = '<div class="where">' + where(p, n) + '</div>' + words(p);
  if (document.body.classList.contains('presenter')) consoleShow();
  history.replaceState(null, '', location.search + '#' + (n + 1));
  if (!quiet) send({ page: n });
}

// ---- presenter mode: this window shows the words, a second one the slide, in step
try { chan = new BroadcastChannel('renovate-talk'); chan.onmessage = function (e) { take(e.data); }; } catch (e) {}
function send(m) {
  m = { rtalk: m };
  try { if (chan) chan.postMessage(m); } catch (e) {}
  try { if (win && !win.closed) win.postMessage(m, '*'); } catch (e) {}
  try { if (window.opener && !window.opener.closed) window.opener.postMessage(m, '*'); } catch (e) {}
}
function take(d) {
  var m = d && d.rtalk; if (!m) return;
  if ('page' in m && m.page !== n) show(m.page, true);
  if (m.hello && !AUDIENCE) send({ page: n });
}
addEventListener('message', function (e) { take(e.data); });
function openSlides() {
  win = open(location.pathname + '?audience#' + (n + 1), 'renovate-talk-slides');
  setTimeout(function () { send({ page: n }); }, 600);
}
function presenter(on) {
  document.body.classList.toggle('presenter', on);
  if (on) { openSlides(); consoleShow(); } else fit();
}
function startAt(p) { var m = /^(\\d+):(\\d+)$/.exec(p.start || ''); return m ? +m[1] * 60 + +m[2] : null; }
function consoleShow() {
  var p = PAGES[n];
  document.getElementById('pnow').innerHTML = art(n);
  document.getElementById('next').innerHTML = n + 1 < PAGES.length ? '<div class="frame">' + art(n + 1) + '</div>' : '<div class="end">the end</div>';
  var pn = document.getElementById('pnotes');
  pn.innerHTML = '<div class="where">' + where(p, n) + '</div>' + words(p);
  var cur = pn.querySelector('.seg.now');
  if (cur) pn.scrollTop = Math.max(0, cur.offsetTop - pn.offsetTop - 60); else pn.scrollTop = 0;
  tick();
}
// the clock starts with the presenter's first key or button, not with a page
function startClock() { if (t0 === null && document.body.classList.contains('presenter')) t0 = Date.now(); }
// the pace: behind only once the clock is past the NEXT slide's planned start,
// ahead only while it hasn't reached this slide's; in between, on time
var SLOT = 600; // the talk's slot in seconds: 10 minutes, no questions inside it
function tick() {
  var s = t0 === null ? 0 : Math.floor((Date.now() - t0) / 1000), el = document.getElementById('time');
  el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  el.classList.toggle('late', s > SLOT);
  var p = PAGES[n], w = document.getElementById('where'), k = n, j = n + 1;
  while (k > 0 && startAt(PAGES[k]) === null && PAGES[k].main) k--;
  // every build of a slide carries the slide's start: skip to the first page with another one
  while (j < PAGES.length && PAGES[j].main && (startAt(PAGES[j]) === null || PAGES[j].start === p.start)) j++;
  var a = startAt(PAGES[k]), z = j < PAGES.length && PAGES[j].main ? startAt(PAGES[j]) : SLOT, late = false;
  var txt = p.main ? 'slide ' + (p.n || 1) + ', build ' + p.build + ' of ' + p.builds : (p.n === 'end' ? 'questions' : 'backup ' + p.n);
  if (a !== null && z !== null && p.main && t0 !== null) {
    late = s > z;
    txt += ' · planned ' + PAGES[k].start + ' to ' + Math.floor(z / 60) + ':' + String(z % 60).padStart(2, '0')
      + (late ? ', ' + (s - z) + ' s behind' : s < a ? ', ' + (a - s) + ' s ahead' : ', on time');
  }
  w.textContent = txt; w.classList.toggle('late', late);
}
setInterval(function () { if (document.body.classList.contains('presenter')) tick(); }, 500);
document.getElementById('bprev').onclick = function () { startClock(); show(n - 1); };
document.getElementById('bnext').onclick = function () { startClock(); show(n + 1); };
document.getElementById('breset').onclick = function () { t0 = null; tick(); };
document.getElementById('bwin').onclick = openSlides;
document.getElementById('bexit').onclick = function () { presenter(false); };
if (AUDIENCE) send({ hello: true });
// Full screen = the Fullscreen API, the browser's own full screen (F11) or a
// window as large as the screen. In full screen the notes are hidden.
function isFull() { return !!document.fullscreenElement || matchMedia('(display-mode: fullscreen)').matches || (Math.abs(innerHeight - screen.height) < 3 && Math.abs(innerWidth - screen.width) < 3); }
function mode() { document.body.classList.toggle('full', isFull()); }
addEventListener('resize', function () { fit(); mode(); });
document.addEventListener('fullscreenchange', mode);
addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key !== 'p' && e.key !== 'P') startClock();
  document.body.classList.add('clean');
  if (['ArrowRight', ' ', 'PageDown', 'Enter', 'ArrowDown'].indexOf(e.key) >= 0) { e.preventDefault(); show(n + 1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].indexOf(e.key) >= 0) { e.preventDefault(); show(n - 1); }
  else if (e.key === 'Home') show(0);
  else if (e.key === 'End') show(PAGES.length - 1);
  else if (e.key === 'n' || e.key === 'N') notes.hidden = !notes.hidden;
  else if (e.key === 'f' || e.key === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); }
  else if (e.key === 'g' || e.key === 'G') { var k = parseInt(prompt('Go to page (1–' + PAGES.length + ')'), 10); if (k) show(k - 1); }
  else if ((e.key === 'p' || e.key === 'P') && !AUDIENCE) presenter(!document.body.classList.contains('presenter'));
});
slide.addEventListener('click', function (e) { if (e.target.closest('a')) return; document.body.classList.add('clean'); show(n + 1); });
// The wheel: one notch, one page. A clicker or the Flipper's Slides remote scrolls.
var wheelAt = 0, wheelSum = 0;
addEventListener('wheel', function (e) {
  // presenter window: the wheel never turns the page (previews, notes and buttons scroll or do nothing)
  if (document.body.classList.contains('presenter')) return;
  if (e.target.closest && e.target.closest('#notes')) return; // the notes scroll
  e.preventDefault();
  var now = Date.now();
  if (now - wheelAt > 400) wheelSum = 0;
  wheelSum += e.deltaY;
  if (Math.abs(wheelSum) >= 30 && now - wheelAt > 250) { document.body.classList.add('clean'); show(n + (wheelSum > 0 ? 1 : -1)); wheelAt = now; wheelSum = 0; }
}, { passive: false });
fit(); mode(); show(n, true);
</script>
</body>
</html>
`;
const file = join(OUT, `${talk}-talk.html`);
writeFileSync(file, doc);
// --site: the same file as the site's page for the talk, dist/<talk>/talk/ (after lib/build.mjs, which rewrites dist/<talk>)
if (process.argv.includes('--site')) {
  const site = join(ROOT, 'dist', talk, 'talk');
  mkdirSync(site, { recursive: true });
  writeFileSync(join(site, 'index.html'), doc);
  console.log(`site page -> ${join(site, 'index.html')}`);
}
console.log(`${pages.length} pages, ${(doc.length / 1e6).toFixed(1)} MB, fonts ${cache.size} files, drawings ${Object.keys(ART).join(', ')} -> ${file}`);
