// The gate of any change that must leave the Quantum talk as it is: every
// frame of the built deck, compared pixel by pixel with a folder of reference
// frames (01.png, 02.png, ...). One different pixel fails.
//   node tools/qtalk-diff.mjs <reference folder> [built deck.html]
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [refDir, deck = join(ROOT, '.shots', 'deck', 'quantum-v6', 'quantum-talk.html')] = process.argv.slice(2);
if (!refDir) { console.error('usage: node tools/qtalk-diff.mjs <reference folder> [built deck.html]'); process.exit(1); }
const puppeteer = createRequire(join(ROOT, 'package.json'))('puppeteer-core');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = join(ROOT, '.shots', 'deck', 'quantum-diff');
mkdirSync(OUT, { recursive: true });

const refs = readdirSync(refDir).filter((f) => /^\d+\.png$/.test(f)).sort();
const url = pathToFileURL(resolve(deck)).href + '?audience#';
let bad = 0, count = 0;
// four browsers, each with one page: a page in the background doesn't paint,
// and two decks in one browser would follow each other
const WORKERS = 4;
await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', protocolTimeout: 30000 });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(url + '1', { waitUntil: 'networkidle0' });
    if (w === 0) {
      count = await page.evaluate(() => PAGES.length);
      if (count !== refs.length) { console.error(`${count} frames built, ${refs.length} reference frames`); bad++; }
    }
    for (let i = w; i < refs.length; i += WORKERS) {
      await page.goto('about:blank');
      await page.goto(url + (i + 1), { waitUntil: 'networkidle0' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll('#slide image')].map((im) => { const x = new Image(); x.src = im.getAttribute('href'); return x.decode(); }));
      });
      await new Promise((r) => setTimeout(r, 400)); // sooner, a scaled drawing isn't at its final quality yet
      const now = Buffer.from(await page.screenshot()), ref = readFileSync(join(refDir, refs[i]));
      if (now.equals(ref)) continue;
      const d = await page.evaluate(differ, now.toString('base64'), ref.toString('base64'));
      if (!d.n) continue;
      bad++;
      writeFileSync(join(OUT, refs[i]), now);
      console.error(`frame ${refs[i]}: ${d.n < 0 ? 'another size' : `${d.n} pixels differ, by up to ${d.max} of 255, in ${d.box.join(', ')}`}`);
    }
  } finally { await browser.close(); }
}));

// runs in the page: how many pixels differ, by how much, and where
async function differ(a, b) {
  const px = async (s) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode();
    const c = new OffscreenCanvas(im.width, im.height), g = c.getContext('2d'); g.drawImage(im, 0, 0);
    return g.getImageData(0, 0, im.width, im.height);
  };
  const A = await px(a), B = await px(b);
  if (A.width !== B.width || A.height !== B.height) return { n: -1 };
  let n = 0, max = 0, x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
  for (let k = 0; k < A.data.length; k += 4) {
    let e = 0;
    for (let j = 0; j < 4; j++) e = Math.max(e, Math.abs(A.data[k + j] - B.data[k + j]));
    if (!e) continue;
    const x = (k / 4) % A.width, y = Math.floor(k / 4 / A.width);
    n++; max = Math.max(max, e); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { n, max, box: [x0, y0, x1, y1] };
}
if (bad) { console.error(`FAILED: ${bad} of ${refs.length}; the new frames are in ${OUT}`); process.exit(1); }
console.log(`${count} frames, all pixel-identical to ${refDir}`);
