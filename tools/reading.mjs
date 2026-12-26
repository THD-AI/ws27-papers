// Reading: what a reader has on the screen while the page moves.
//
//   node tools/reading.mjs <slug> [device ...] [--pace slow,read,skim,flick,back] [--input keys,sideways,reduced]
//        [--steps] [--shots] [--query a=b] [--finger <px a second>] [--dist <folder>] [--out <folder>] [--headed]
//
// motion.mjs asks whether a step is triggered by scroll and played by time,
// timing.mjs how long it takes at reading pace, perf.mjs whether frames are
// late. They scroll by script, and on a touch screen the engine moves a
// drawing only while the page moves, so a page set by script and left alone
// says little about a finger. This tool scrolls with the browser's own input
// (a finger that swipes and lets go, a wheel with notches, the space bar):
//   - when a step starts and when it ends: is its figure in view, and its
//     passage? how much of the screen is figure, how much text?
//   - at each rest of the reader: does a drawing in view stand unfinished?
//   - jitter: does anything pinned leave its place, anything in the text move
//     in the page, does the margin's figure go back while the reader doesn't?
//   - late frames, while a drawing plays and while none does;
//   - sideways: can the page be pushed sideways?
//   - reduced: with prefers-reduced-motion, does anything still play?
// --steps, without scrolling: how fast the parts of each drawing move, in
// pixels and in screens a second, at the engine's own pace. Three kinds, as an
// eye does three things with them: what travels is followed, lettering that
// travels is read on the way, and a line being drawn stays and is seen after.
//
// --shots writes a picture at every rest into <device>-<pace>/, for whoever
// looks; a run with pictures is no measure of late frames.
//
// It judges nothing and ends with 0: what is too fast, too large or too late
// is for whoever reads the numbers. Writes <out>/<slug>/<device>-<pace>.json
// (every transition, rest and frame) and prints one line a run. Late frames
// say something only when nothing else runs on the machine.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';
import { startServer } from './serve.mjs';

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DEVICES = {
  phone: { width: 390, height: 844, touch: true },
  sideways: { width: 844, height: 390, touch: true },
  '9x16': { width: 412, height: 732, touch: true },
  tablet: { width: 820, height: 1180, touch: true },
  'tablet-wide': { width: 1180, height: 820, touch: true },
  laptop: { width: 1440, height: 900 },
  desktop: { width: 1920, height: 1080 },
  '4x5': { width: 1080, height: 1350 },
  upright: { width: 1080, height: 1920 },             // a monitor turned on its side
  'upright-large': { width: 1440, height: 2560 },
  wide: { width: 2560, height: 1080 },
  'ultra-wide': { width: 3440, height: 1440 },
};
// One move of the reader and the rest after it. far: share of the window;
// speed: px a second of the finger; notches of 100 px, `gap` ms apart; rest
// in ms, or 'played': until the drawing has come to rest, at most 3.5 s.
const PACES = {
  slow: { touch: { far: 0.3, speed: 500, rest: 'played' }, wheel: { notches: 1, gap: 0, rest: 'played' } },
  // a careful reader as people swipe: short, let go while moving, the page runs on
  read: { touch: { far: 0.2, speed: 900, rest: 'played', fling: true }, wheel: { notches: 2, gap: 90, rest: 'played' } },
  skim: { touch: { far: 0.6, speed: 1200, rest: 500 }, wheel: { notches: 3, gap: 80, rest: 600 } },
  flick: { touch: { far: 0.7, speed: 3500, rest: 120, fling: true }, wheel: { notches: 10, gap: 35, rest: 200 } },
  back: { up: true, touch: { far: 0.6, speed: 1200, rest: 500 }, wheel: { notches: 3, gap: 80, rest: 600 } },
};
const INPUTS = ['keys', 'sideways', 'reduced'];

const args = process.argv.slice(2);
const has = (n) => args.includes('--' + n);
const option = (n, d) => (has(n) ? args[args.indexOf('--' + n) + 1] : d);
const [slug, ...names] = args.filter((a, i) => !a.startsWith('--') && !['--pace', '--input', '--query', '--finger', '--dist', '--out'].includes(args[i - 1]));
const list = (s) => s.split(',').filter(Boolean);
const paces = list(option('pace', has('input') || has('steps') ? '' : Object.keys(PACES).join(',')));
const inputs = list(option('input', ''));
const wrong = [...names.filter((n) => !DEVICES[n]), ...paces.filter((p) => !PACES[p]), ...inputs.filter((i) => !INPUTS.includes(i))];
if (!slug || wrong.length) {
  console.error(`usage: node tools/reading.mjs <slug> [${Object.keys(DEVICES).join(' | ')} ...] [--pace ${Object.keys(PACES)}] [--input ${INPUTS}] [--steps] [--shots] [--query a=b] [--finger <px a second>] [--dist <folder>] [--out <folder>] [--headed]${wrong.length ? '\nnot known: ' + wrong.join(', ') : ''}`);
  process.exit(2);
}
const devices = names.length ? names : Object.keys(DEVICES);
const out = resolve(option('out', '.shots/reading'), slug);
mkdirSync(out, { recursive: true });
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const pct = (v) => Math.round(v * 100) + '%';

// ---------------------------------------------------------------------------
// In the page: one look a frame
// ---------------------------------------------------------------------------
function recorder() {
  const players = [...window.__engine.players, ...window.__engine.stills];
  const clip = (r) => ({ l: Math.max(0, r.left), t: Math.max(0, r.top), r: Math.min(innerWidth, r.right), b: Math.min(innerHeight, r.bottom) });
  const area = (c) => Math.max(0, c.r - c.l) * Math.max(0, c.b - c.t);
  const seen = (el) => { const r = el.getBoundingClientRect(); return r.width * r.height ? area(clip(r)) / (r.width * r.height) : 0; };
  const drawing = (slot) => slot.frame.querySelector('svg') || slot.frame;
  const shown = (p) => !!(p.slot.handle && p.slot.frame?.getClientRects().length);
  const stepAt = (p, k) => p.seq[Math.min(p.seq.length - 1, k)];
  const words = (el) => (el.textContent.match(/[\p{L}\p{N}]+/gu) || []).length;
  // a figure pinned on top lies over the text that slides under it
  const onTop = (stage) => getComputedStyle(stage).position === 'sticky' && innerWidth < 1000 && innerHeight >= 560;

  // What is on the screen now, in shares of the window. Text is what its
  // blocks take, with the space between their lines.
  const TEXT = 'main p, main li, main h1, main h2, main h3, main figcaption, main td, main th, .scene-caption';
  const screenNow = () => {
    const all = innerWidth * innerHeight;
    const lids = [...document.querySelectorAll('.scene.is-live:not(.is-seq) .scene-stage')].filter(onTop).map((s) => clip(s.getBoundingClientRect())).filter((c) => area(c));
    let text = 0, n = 0;
    for (const el of document.querySelectorAll(TEXT)) {
      if (el.closest('svg') || el.parentElement.closest('p, li, figcaption, td, .scene-caption')) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || r.bottom <= 0 || r.top >= innerHeight || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const c = clip(r);
      if (!el.closest('.scene-stage')) for (const o of lids) if (c.t < o.b && c.b > o.t) c.t = o.b;
      text += area(c);
      n += words(el) * area(c) / (r.width * r.height);
    }
    let figure = 0;
    for (const slot of new Set(players.filter(shown).map((p) => p.slot))) figure += area(clip(drawing(slot).getBoundingClientRect()));
    return { figure: +(figure / all).toFixed(3), text: +(text / all).toFixed(3), words: Math.round(n) };
  };
  // The figure of a player and the passage its k-th step belongs to.
  const viewOf = (p, k) => {
    const r = drawing(p.slot).getBoundingClientRect(), s = p.slot.scene;
    const v = { y: Math.round(scrollY), figure: +seen(drawing(p.slot)).toFixed(2), figureTop: +(r.top / innerHeight).toFixed(2), wide: +(r.width / innerWidth).toFixed(2), high: +(r.height / innerHeight).toFixed(2), screen: screenNow() };
    const passage = s && (s.play === p ? s.passages[s.groupOf.indexOf(k)] : s.passages.find((q) => Number(q.dataset.step) === p.seq[0]));
    if (passage) {
      const q = passage.getBoundingClientRect(), edge = onTop(s.stage) ? Math.max(0, s.stage.getBoundingClientRect().bottom) : 0;
      v.passage = +(Math.max(0, Math.min(q.bottom, innerHeight) - Math.max(q.top, edge)) / Math.max(1, q.height)).toFixed(2);
      v.passageTop = +(q.top / innerHeight).toFixed(2);
      v.textFrom = +(edge / innerHeight).toFixed(2);                               // where the room for text begins, under a figure pinned on top
      const before = s.passages[s.passages.indexOf(passage) - 1];
      if (before) v.beforeEnds = +(before.getBoundingClientRect().bottom / innerHeight).toFixed(2);
    }
    return v;
  };

  const R = { frames: [], runs: [], rests: [], pinned: [], moved: [], back: [], on: true };
  window.__reading = R;
  const at = new Map(players.map((p) => [p, { pos: p.pos, run: null }]));
  const stages = [...document.querySelectorAll('.scene.is-live .scene-stage')].map((el) => ({ el, away: null }));   // away: since when it is not in its place
  const blocks = [...document.querySelectorAll('main.body > *, .passage')].map((el) => ({ el, y: null }));
  const rail = document.querySelector('.rail-pin .fig-margin');
  let last = performance.now(), y0 = scrollY, turn = 0, railY = null, railDir = 0;

  const look = (p, now) => {
    const a = at.get(p);
    if (p.pos === a.pos) return;
    const on = shown(p) && seen(drawing(p.slot)) > 0, dir = Math.sign(p.pos - a.pos);
    const k = dir > 0 ? Math.floor(a.pos + 0.0011) : Math.ceil(a.pos - 0.0011) - 1;   // the step being played
    if ((!on && !a.run) || Math.abs(p.pos - a.pos) < 0.0011) { a.pos = p.pos; return; }                                 // set where nobody sees it
    if (a.run && (a.run.k !== k || a.run.dir !== dir)) {
      // it came to its end but for a rounding error, and the next step has begun
      if (a.run.dir > 0 && a.pos > a.run.k + 0.999) { a.run.done = true; a.run.end = viewOf(p, a.run.k); }
      a.run = null;
    }
    if (!a.run) R.runs.push(a.run = { fig: p.slot.id, role: p.slot.role, step: stepAt(p, k), k, dir, from: +a.pos.toFixed(2), t0: last, authored: window.__engine.duration(p, Math.min(p.seq.length - 1, k)), playing: 0, jump: 0, start: viewOf(p, k) });
    const run = a.run;
    run.playing += now - last;
    run.jump = Math.max(run.jump, Math.abs(p.pos - a.pos));
    run.t1 = now;
    run.to = +p.pos.toFixed(2);
    if (dir > 0 ? p.pos > k + 0.999 : p.pos < k + 0.001) { run.done = true; run.end = viewOf(p, k); a.run = null; }
    a.pos = p.pos;
  };
  const frame = (now) => {
    if (!R.on) return;
    const y = scrollY, dy = y - y0;
    R.frames.push([+(now - last).toFixed(1), +dy.toFixed(1), document.documentElement.dataset.moving ? 1 : 0, Math.round(scrollX)]);
    for (const p of players) look(p, now);
    // A pinned figure stays where it is while the page moves under it. Leaving
    // its place for a frame or two and coming back is a jerk; coming to it and
    // being let go at the end of its scene are not.
    for (const s of stages) {
      const css = getComputedStyle(s.el), off = css.position === 'sticky' ? s.el.getBoundingClientRect().top - parseFloat(css.top) : NaN;
      if (Math.abs(off) <= 0.5) {
        if (s.away?.frames > 0 && s.away.frames <= 3) R.pinned.push({ y: Math.round(y), by: s.away.by, fig: s.el.closest('.scene').querySelector('[data-fig]')?.dataset.fig });
        s.away = { frames: 0, by: 0 };
      } else if (s.away) { s.away.frames++; if (!(Math.abs(off) <= Math.abs(s.away.by))) s.away.by = +off.toFixed(1); }
    }
    // Every tenth frame: has a block of the text another place in the page?
    // All that lies below one change moves with it, so the first counts.
    if (R.frames.length % 10 === 0) {
      let told = false;
      for (const b of blocks) {
        const r = b.el.getBoundingClientRect(), v = r.top + y;
        if (!told && b.y !== null && r.height && Math.abs(v - b.y) > 1) { told = true; R.moved.push({ y: Math.round(y), by: +(v - b.y).toFixed(1), what: b.el.className || b.el.nodeName, seen: r.top < innerHeight && r.bottom > 0 }); }
        b.y = v;
      }
    }
    // The margin's figure moves with the scroll: does it turn while the reader doesn't?
    if (rail) {
      const v = rail.getBoundingClientRect().top;
      if (railY !== null && Math.abs(v - railY) > 1) {
        const d = Math.sign(v - railY);
        if (railDir && d !== railDir && dy && Math.sign(dy) === turn) R.back.push({ y: Math.round(y), by: +(v - railY).toFixed(1) });
        railDir = d;
      }
      railY = v;
    }
    if (dy) turn = Math.sign(dy);
    y0 = y; last = now;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // The reader rests: what is on the screen, and which drawing stands unfinished.
  R.rest = () => {
    const half = players.filter((p) => shown(p) && Math.abs(p.pos - Math.round(p.pos)) > 0.02 && seen(drawing(p.slot)) > 0.3)
      .map((p) => ({ fig: p.slot.id, step: stepAt(p, Math.floor(p.pos)), done: +(p.pos % 1).toFixed(2), seen: +seen(drawing(p.slot)).toFixed(2) }));
    R.rests.push({ y: Math.round(scrollY), ...screenNow(), half });
  };
  R.stop = () => { R.on = false; const { rest, stop, on, ...data } = R; return { ...data, page: document.documentElement.scrollHeight, wider: document.documentElement.scrollWidth - innerWidth }; };
}

// ---------------------------------------------------------------------------
// In the page, for --steps: the fastest part of each drawing in each step
// ---------------------------------------------------------------------------
// The states are set one by one, 60 to a second of the engine's own pace, so
// the machine's speed plays no part. A part's speed: how far its edges get in
// a tenth of a second, or, for a line being drawn, how far its end gets (so a
// scribble counts as fast as it crosses the picture, not as its pen).
function speeds() {
  const DRAWN = 'text, circle, ellipse, rect, line, path, polyline, polygon, image, use';
  const TENTH = 6;
  const rows = [];
  for (const p of [...window.__engine.players, ...window.__engine.stills]) {
    const slot = p.slot;
    if (!slot.handle || !slot.frame?.getClientRects().length) continue;
    const svg = slot.frame.querySelector('svg'), box = svg.getBoundingClientRect(), keep = p.pos;
    const parts = [...svg.querySelectorAll(DRAWN)].filter((el) => !el.closest('defs, clipPath, mask, marker, pattern, symbol'));
    const lengths = new Map();
    const lengthOf = (el) => { if (!lengths.has(el)) lengths.set(el, el.getTotalLength()); return lengths.get(el); };
    const endOf = (el, off) => { const q = el.getPointAtLength(lengthOf(el) * (1 - off)).matrixTransform(el.getScreenCTM()); return [q.x, q.y]; };
    for (let k = 0; k < p.seq.length; k++) {
      const seconds = window.__engine.duration(p, k), n = Math.round(seconds * 60);
      const past = [];
      let best = { v: 0 }, travels = 0, letters = 0, drawn = 0, together = 0;
      for (let f = 0; f <= n; f++) {
        window.__engine.at(p, k + f / n);
        const o = svg.getBoundingClientRect();
        const now = parts.map((el) => {
          if (!el.getClientRects().length) return null;
          const r = el.getBoundingClientRect(), dash = el.getAttribute('stroke-dashoffset');
          return [r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top, dash === null ? null : endOf(el, parseFloat(dash))];
        });
        let many = 0;
        const before = past.length === TENTH ? past.shift() : null;
        past.push(now);
        if (before) now.forEach((a, i) => {
          const b = before[i];
          if (!a || !b) return;
          const dx = Math.max(Math.abs(a[0] - b[0]), Math.abs(a[2] - b[2])), dy = Math.max(Math.abs(a[1] - b[1]), Math.abs(a[3] - b[3]));
          const tip = a[4] && b[4] ? Math.hypot(a[4][0] - b[4][0], a[4][1] - b[4][1]) : 0, move = Math.hypot(dx, dy), v = Math.max(tip, move) * 60 / TENTH;
          if (v > 5) many++;
          if (parts[i].nodeName === 'text') letters = Math.max(letters, move * 60 / TENTH);
          else if (tip) drawn = Math.max(drawn, tip * 60 / TENTH);
          else travels = Math.max(travels, move * 60 / TENTH);
          if (v > best.v) best = { v, at: f / 60, what: parts[i].nodeName + (tip >= move ? ', drawn' : ', moved'), across: tip >= move && tip ? Math.abs(a[4][0] - b[4][0]) > Math.abs(a[4][1] - b[4][1]) : dx > dy };
        });
        together = Math.max(together, many);
      }
      rows.push({ fig: slot.id, role: slot.role, step: p.seq[k], seconds: +seconds.toFixed(2), pxPerS: Math.round(best.v), screensPerS: +(best.v / (best.across ? innerWidth : innerHeight)).toFixed(2), at: +(best.at || 0).toFixed(2), what: best.what || 'only fades', travels: Math.round(travels), letters: Math.round(letters), drawn: Math.round(drawn), parts: parts.length, together, width: Math.round(box.width), height: Math.round(box.height) });
    }
    window.__engine.at(p, keep);
  }
  return rows;
}

// ---------------------------------------------------------------------------
// The reader's hand
// ---------------------------------------------------------------------------
const still = (page) => page.evaluate(() => new Promise((ok) => {
  let y = scrollY, n = 0;
  const look = () => { n = scrollY === y ? n + 1 : 0; y = scrollY; if (n > 5) ok(); else requestAnimationFrame(look); };
  look();
}));
const rest = (page, how) => (how !== 'played' ? wait(how) : page.evaluate(() => new Promise((ok) => {
  const from = performance.now();
  const look = () => { const t = performance.now() - from; if (t > 3500 || (t > 120 && !document.documentElement.dataset.moving)) ok(); else requestAnimationFrame(look); };
  look();
})));
// aside: 0 straight down, 1 only sideways, between them a slant
async function move(page, cdp, d, pace, aside = 0) {
  const x = Math.round(d.width / 2), up = pace.up ? -1 : 1, down = aside === 1 ? 0 : up;
  if (d.touch) {
    // A finger as it moves: down, a point every 16 ms, up. With fling it
    // leaves the glass while moving, and the page runs on by itself: the
    // browser takes the speed from the times sent along, without them it is
    // lost (169 px of finger: 153 px of page without, about 290 with; a real
    // phone runs on for longer). Input.synthesizeScrollGesture does not move
    // an emulated phone's page at all.
    const m = pace.touch, far = [aside * d.width * 0.45, down * d.height * m.far], length = Math.hypot(...far);
    const from = [x + far[0] / 2, (d.height + far[1]) / 2];
    const t0 = performance.now(), clock = Date.now(), points = Math.ceil(length / Number(option('finger', m.speed)) / 0.016);
    const touch = (type, ms, p) => cdp.send('Input.dispatchTouchEvent', { type, timestamp: (clock + ms) / 1000, touchPoints: p ? [{ x: Math.round(p[0]), y: Math.round(p[1]) }] : [] });
    await touch('touchStart', 0, from);
    for (let i = 1; i <= points; i++) {
      await wait(Math.max(0, i * 16 - (performance.now() - t0)));
      await touch('touchMove', i * 16, [from[0] - far[0] * i / points, from[1] - far[1] * i / points]);
    }
    if (!m.fling) await wait(120);
    await touch('touchEnd', points * 16 + (m.fling ? 2 : 120));
  } else {
    const m = pace.wheel;
    for (let i = 0; i < m.notches; i++) {
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y: Math.round(d.height / 2), deltaX: aside * 100, deltaY: 100 * down });
      if (m.gap) await wait(m.gap);
    }
  }
  await still(page);
}

// ---------------------------------------------------------------------------
// The runs
// ---------------------------------------------------------------------------
const { server, port } = await startServer(resolve(option('dist', 'dist')), 0);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: has('headed') ? false : 'new', protocolTimeout: 600000, args: ['--hide-scrollbars', '--enable-smooth-scrolling'] });

// Moves until the page is at its end, and stops if it does not move at all.
async function through(page, up, once) {
  for (let i = 0, y = NaN, same = 0; i < 700 && !(await ended(page, up)) && same < 5; i++) {
    await once();
    const now = await page.evaluate(() => scrollY);
    same = now === y ? same + 1 : 0;
    if (same === 5) console.error(`the page stands still at ${now} px: stopped`);
    y = now;
  }
}
async function open(d, reduced = false) {
  const page = await browser.newPage();
  if (reduced) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.setViewport({ width: d.width, height: d.height, isMobile: !!d.touch, hasTouch: !!d.touch, deviceScaleFactor: d.touch ? 2 : 1 });
  await page.goto(`http://localhost:${port}/${slug}/?${option('query', '')}`, { waitUntil: 'networkidle0', timeout: 90000 });
  await page.waitForFunction(() => document.documentElement.dataset.ready === '1', { timeout: 30000 });
  await wait(600);
  return { page, cdp: await page.createCDPSession() };
}
const ended = (page, up) => page.evaluate((u) => (u ? scrollY <= 1 : scrollY >= document.documentElement.scrollHeight - innerHeight - 2), up);
const median = (v) => { const s = [...v].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };

function line(name, { frames, runs, rests, pinned, moved, back }) {
  const f = frames.slice(2), fwd = runs.filter((r) => r.dir > 0), with_ = rests.filter((r) => r.figure > 0.05);
  const gone = fwd.filter((r) => r.done && r.end.figure < 0.6).length;
  return `${name.padEnd(15)} ${String(fwd.length).padStart(3)} plays forward: ${fwd.filter((r) => !r.done).length} broken off, ${gone} ended with under 60% of the figure in view; ${rests.filter((r) => r.half.length).length} of ${rests.length} rests with a drawing half done; `
    + `beside a figure: figure ${pct(median(with_.map((r) => r.figure)))}, text ${pct(median(with_.map((r) => r.text)))}; pinned moved ${pinned.length}, text moved ${moved.filter((m) => m.seen).length}, margin turned ${back.length}; `
    + `frames over 25 ms ${f.filter((q) => q[0] > 25).length} of ${f.length} (${f.filter((q) => q[0] > 25 && q[2]).length} while drawing), longest ${Math.round(Math.max(0, ...f.map((q) => q[0])))} ms`;
}
async function record(page, name, d, pace) {
  await wait(150);   // a step in its last frames comes to its end
  const data = await page.evaluate(() => window.__reading.stop());
  writeFileSync(join(out, `${name}-${pace}.json`), JSON.stringify({ device: { name, ...d }, pace, ...data }));
  return data;
}
// One look at a rest; with --shots, its picture.
let album = null, count = 0;
const openAlbum = (name) => { album = has('shots') ? join(out, name) : null; count = 0; if (album) mkdirSync(album, { recursive: true }); };
async function look(page) {
  await page.evaluate(() => window.__reading.rest());
  if (album) await page.screenshot({ path: join(album, String(count++).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 70 });
}

try {
  for (const name of devices) {
    const d = DEVICES[name];
    if (has('steps')) {
      const { page } = await open(d);
      const rows = await page.evaluate(speeds);
      writeFileSync(join(out, `${name}-steps.json`), JSON.stringify(rows, null, 1));
      const top = rows.reduce((a, b) => (b.pxPerS > a.pxPerS ? b : a));
      console.log(`${name.padEnd(15)} ${rows.length} steps of ${Math.min(...rows.map((r) => r.seconds))} to ${Math.max(...rows.map((r) => r.seconds))} s; the fastest part: ${top.pxPerS} px a second, ${top.screensPerS} screens (${top.fig}, step ${top.step}: ${top.what})`);
      await page.close();
    }
    for (const p of paces) {
      const pace = PACES[p], { page, cdp } = await open(d);
      openAlbum(`${name}-${p}`);
      if (pace.up) { await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await wait(600); }
      await page.evaluate(recorder);
      await through(page, pace.up, async () => { await move(page, cdp, d, pace); await rest(page, (d.touch ? pace.touch : pace.wheel).rest); await look(page); });
      console.log(line(`${name} ${p}`, await record(page, name, d, p)));
      await page.close();
    }
    for (const input of inputs) {
      const { page, cdp } = await open(d, input === 'reduced');
      openAlbum(`${name}-${input}`);
      await page.evaluate(recorder);
      if (input === 'reduced') {
        await through(page, false, async () => { await move(page, cdp, d, PACES.skim); await look(page); });
        const data = await record(page, name, d, input);
        console.log(`${`${name} reduced`.padEnd(15)} ${data.runs.filter((r) => !(r.done && r.jump > 0.9)).length} plays, ${data.rests.filter((r) => r.half.length).length} of ${data.rests.length} rests with a drawing half done`);
      } else if (input === 'keys') {
        await through(page, false, async () => { await page.keyboard.press('Space'); await still(page); await rest(page, 'played'); await look(page); });
        console.log(line(`${name} keys`, await record(page, name, d, input)));
      } else {
        // straight sideways and at a slant, at every fourth window of the page
        const windows = await page.evaluate(() => Math.floor(document.documentElement.scrollHeight / innerHeight));
        for (let i = 0; i < windows; i += 4) for (const aside of [1, 0.4]) {
          await page.evaluate((y) => scrollTo(0, y), i * d.height);
          await still(page);
          await move(page, cdp, d, PACES.skim, aside);
          await look(page);
        }
        const data = await record(page, name, d, input);
        console.log(`${`${name} sideways`.padEnd(15)} the page is ${data.wider} px wider than the window and went ${Math.max(...data.frames.map((f) => Math.abs(f[3])))} px sideways`);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
