// Builds the Quantum talk (talks/quantum/v6; --deck <folder> for another) as ONE self-contained
// page: every page drawn once from the deck's source, the two drawings and
// the fonts embedded, no server or network at the talk. It is both the file
// to present from and the talk's page on the site (dist/other-half/talk/).
// Right, Space or a click: next. Left: back. Home, End. N: speaker notes.
// F: full screen. Ctrl+P: every page, one per sheet, at 13.333 x 7.5 in.
//   node tools/qtalk-site.mjs [--site [rhyme]] [--results <results.csv> [--claim <title>]]
// Writes quantum-talk.html (today's talk) and quantum-talk-rhyme.html (with the
// block "Who writes the reader?"). --site publishes the first, --site rhyme the second,
// and puts the teleprompter beside it (dist/other-half/talk/teleprompter/).
// --results: the study's table, one row per run (cond, agent, task, attempt,
// status, passed), for the study's page in quantum-talk-rhyme.html. It stays
// outside this repository; without it that page shows the question and the test.
// --claim gives that page its title: it says what the results are, so it stays
// out of the source as well.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { startServer } from './serve.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// the deck folder under talks/quantum/: v6 by default; --deck <folder> builds
// another (v5 is kept under the tag archive/quantum-deck-v5)
const di = process.argv.indexOf('--deck');
const VER = di > 0 ? process.argv[di + 1] : 'v6';
const DECK = join(ROOT, 'talks', 'quantum', VER);
const require = createRequire(join(ROOT, 'package.json'));
const puppeteer = require('puppeteer-core');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = join(ROOT, '.shots', 'deck', 'quantum-' + VER);
mkdirSync(OUT, { recursive: true });

// 1. Fonts: the latin subsets of the deck's Google fonts, and Excalifont, inlined.
const src = readFileSync(join(DECK, 'index.html'), 'utf8');
const cssUrl = src.match(/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/)[1].replace(/&amp;/g, '&');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const css = await (await fetch(cssUrl, { headers: { 'user-agent': UA } })).text();
let fontCss = '';
for (const b of css.split('/* ').slice(1).filter((x) => /^(latin|latin-ext) \*\//.test(x))) {
  const url = b.match(/url\((https:[^)]+)\)/)[1];
  const data = Buffer.from(await (await fetch(url)).arrayBuffer()).toString('base64');
  fontCss += b.slice(b.indexOf('*/') + 2).replace(url, `data:font/woff2;base64,${data}`) + '\n';
}
const excali = readFileSync(join(ROOT, 'lib', 'vendor', 'excalifont', 'Excalifont.woff2')).toString('base64');
fontCss += `@font-face { font-family: 'Excalifont'; src: url(data:font/woff2;base64,${excali}) format('woff2'); }\n`;

// 2. The drawings, embedded once each and referenced by every page that uses them.
const img = (f) => `data:image/png;base64,${readFileSync(join(DECK, f)).toString('base64')}`;
const IMAGES = { 'heap.png': img('heap.png'), 'read.png': img('read.png') };

// The study's results, counted per condition: a run counts once its agent ran,
// and passes when the scorer said so. Rehearsal rows (the stub) are left out.
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] || '' : null; };
const RESULTS = arg('--results') === null ? null : { ...readResults(resolve(arg('--results'))), claim: arg('--claim') };

function readResults(file) {
  // unpublished numbers: a file inside this public repository, or any checkout of it, is refused
  const repo = (dir) => { try { return resolve(dir, execFileSync('git', ['-C', dir, 'rev-parse', '--git-common-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch { return null; } };
  if (repo(dirname(file)) === repo(ROOT)) throw new Error('--results: keep the results file outside this public repository');
  const [head, ...rows] = csv(readFileSync(file, 'utf8'));
  for (const f of ['cond', 'agent', 'task', 'attempt', 'status', 'passed']) if (!head.includes(f)) throw new Error(`--results: no column "${f}"`);
  const all = rows.map((r) => Object.fromEntries(head.map((f, i) => [f, r[i]]))).filter((r) => r.agent !== 'stub');
  // a right answer counts only once the two readers have judged it: no half-read table on a page
  const unread = all.filter((r) => r.status === 'to-read').length;
  if (unread) throw new Error(`--results: ${unread} programs still wait for the two readers`);
  const runs = all.filter((r) => r.status === 'ran');
  if (!runs.length) throw new Error('--results: no finished run in it');
  // each agent on its own, never added together
  runs.sort((a, b) => a.attempt - b.attempt);
  const cells = {};
  for (const r of runs) {
    (((cells[r.cond] ||= {})[r.agent] ||= {})[r.task] ||= []).push(r.passed === 'True');
  }
  return { runs: runs.length, tasks: [...new Set(runs.map((r) => r.task))].sort(), agents: [...new Set(runs.map((r) => r.agent))].sort(), cells };
}
// quoted fields may hold commas, quotes and line breaks (a run's reason does)
function csv(text) {
  const rows = [[]];
  for (const [, quoted, plain, end] of text.matchAll(/(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r?\n|$)/g)) {
    rows.at(-1).push(quoted !== undefined ? quoted.replace(/""/g, '"') : plain);
    if (end !== ',') rows.push([]);
  }
  return rows.filter((r) => r.length > 1);
}

// Two decks from one source: today's talk, and the one with the block "Who
// writes the reader?". Which one is presented and published is a choice of
// file, never a code change; --site publishes today's.
const { server, port } = await startServer(ROOT, 0);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
const built = {};
try {
  built.today = await buildDeck('', 'quantum-talk.html');
  built.rhyme = await buildDeck('?deck=rhyme', 'quantum-talk-rhyme.html');
} finally { await browser.close(); server.close(); }

async function buildDeck(query, file) {
  // 3. Every page, drawn once by the source page; its SVG kept as it is.
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewport({ width: 1920, height: 1080 });
  if (RESULTS) await page.evaluateOnNewDocument((r) => { window.RESULTS = r; }, RESULTS);
  await page.goto(`http://localhost:${port}/talks/quantum/${VER}/index.html${query}`, { waitUntil: 'networkidle0' });
  if (errors.length) throw new Error(errors.join('\n'));
  await page.waitForFunction('window.DONE', { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  const raw = await page.evaluate(() => [...document.querySelectorAll('.s')].map((el) => ({
    id: el.id, svg: el.innerHTML,
    // the page's title: its big serif lines, in order
    title: [...el.querySelectorAll('text')].filter((t) => parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize) >= 60 && /Newsreader/.test(t.getAttribute('font-family') || getComputedStyle(t).fontFamily) && !/Mono/.test(t.getAttribute('font-family') || getComputedStyle(t).fontFamily) && (t.getAttribute('font-style') || getComputedStyle(t).fontStyle) !== 'italic').map((t) => t.textContent).join(' '),
  })));
  const { order, backups } = await page.evaluate(() => window.DECK);
  await page.close();

  // 4. Page numbers and speaker notes, both by page id: the number is the page's
  // place in the deck's order, the notes its row in notes.md; a row 'm1+' adds
  // to page m1's in the deck with the block. A build step ('m1-1', 'm1-2', ...)
  // shares both with the page it builds.
  const pageNo = (id) => { const k = order.indexOf(id); if (k < 0) throw new Error(`no page ${id} in this deck`); return k + 1; };
  const say = (t) => t.replace(/&#124;/g, '|').replace(/\{([a-z]\d+)\}/g, (_, id) => pageNo(id));
  const notes = {};
  for (const row of readFileSync(join(DECK, 'notes.md'), 'utf8').split(/\r?\n/)) {
    const m = row.match(/^\|\s*([a-z]\d+)(\+?)\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$/);
    if (!m || ![...order, ...backups].includes(m[1]) || (m[2] && !query)) continue;
    if (m[2]) notes[m[1]].say += ' ' + say(m[3]);
    else notes[m[1]] = { say: say(m[3]), term: m[4] };
  }
  const PAGES = raw.map(({ id, svg, title }) => {
    const base = id.replace(/-\d+$/, ''), backup = backups.includes(base), note = notes[base] || { say: '', term: '' };
    if (!backup && !notes[base]) throw new Error(`notes.md has no row for page ${base}`);
    const label = backup ? `backup ${id.slice(1)}` : `${pageNo(base)} / ${order.length}`;
    return { id, label, backup, title: title || (base === 'p1' ? 'The other half of a quantum computer' : ''), svg, ...note };
  });

  // 5. The player (talks/quantum/<deck>/player.html) with the fonts and pages poured in.
  const data = { total: order.length, backups: Math.max(...backups.map((id) => +id.slice(1))), pages: PAGES.map(({ svg, ...p }) => p), svgs: PAGES.map((p) => p.svg), images: IMAGES };
  const html = readFileSync(join(DECK, 'player.html'), 'utf8')
    .replace('/*__FONTS__*/', () => fontCss)
    .replace('/*__DATA__*/null', () => JSON.stringify(data).replace(/<\//g, '<\\/'));
  writeFileSync(join(OUT, file), html);
  console.log('wrote', join(OUT, file), `${(html.length / 1e6).toFixed(1)} MB`, `${PAGES.length} pages`);
  return html;
}

const si = process.argv.indexOf('--site');
if (si > 0) {
  const deck = process.argv[si + 1] === 'rhyme' ? 'rhyme' : 'today';
  if (deck === 'rhyme' && RESULTS && !RESULTS.claim) throw new Error('--site rhyme: the results have no claim yet');
  const dir = join(ROOT, 'dist', 'other-half', 'talk');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), built[deck]);
  console.log('wrote', join(dir, 'index.html'), `(${deck})`);
  mkdirSync(join(dir, 'teleprompter'), { recursive: true });
  copyFileSync(join(ROOT, 'talks', 'quantum', 'rehearsal', 'teleprompter.html'), join(dir, 'teleprompter', 'index.html'));
  console.log('wrote', join(dir, 'teleprompter', 'index.html'));
}
