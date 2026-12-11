import puppeteer from 'puppeteer-core';
import { resolve } from 'node:path';
import { startServer } from './serve.mjs';

const { server, port } = await startServer(resolve('dist'), 0);
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
try {
  for (const slug of ['other-half', 'renovate']) {
    const page = await browser.newPage();
    const viewport = { width: 360, height: 640, isMobile: true, hasTouch: true };
    await page.setViewport(viewport);
    await page.goto(`http://localhost:${port}/${slug}/`, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => document.documentElement.dataset.ready === '1');
    if (slug === 'other-half') {
      // Follow a drawing through the viewport at reading pace. At screen
      // centre it should still have half its scroll travel left.
      const pacing = await page.evaluate(async () => {
        const p = window.__engine.players.find(({ slot }) => {
          const animated = slot.role === 'figure' || (slot.role === 'still' && slot.state > 0);
          return animated && slot.handle && !slot.whole && !slot.frame.closest('details:not([open])')
            && slot.frame.getBoundingClientRect().height > 0;
        });
        const rect = p.slot.frame.getBoundingClientRect();
        const centre = scrollY + rect.top + rect.height / 2;
        const samples = [];
        for (const fraction of [0.7, 0.5, 0.3]) {
          scrollTo(0, centre - innerHeight * fraction);
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          samples.push(p.pos / p.seq.length);
        }
        return samples;
      });
      console.log(slug, { pacing });
      if (!(pacing[0] < 0.4 && Math.abs(pacing[1] - 0.5) < 0.03 && pacing[2] > 0.6)) process.exitCode = 1;
    }
    const y = await page.evaluate(() => {
      const scene = document.querySelector('.scene:not(.is-seq)') || document.querySelector('.scene');
      return Math.round(scene.getBoundingClientRect().top + scrollY);
    });
    await page.evaluate(y => scrollTo(0, y), y - 900);
    await new Promise(resolve => setTimeout(resolve, 600));
    await page.setViewport({ ...viewport, height: 690 });
    const trace = await page.evaluate(async y => {
      const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
      const trace = [];
      for (const offset of [0, 110, 230, 900, 1600, 900, 230, 110, 0]) {
        scrollTo(0, y + offset);
        await frame();
        await frame();
        trace.push({ y: scrollY, expected: y + offset, states: window.__engine.players.map(p => p.slot.last) });
      }
      await new Promise(resolve => setTimeout(resolve, 650));
      trace.push({ y: scrollY, expected: y });
      return trace;
    }, y);
    const drift = Math.max(...trace.map(p => Math.abs(p.y - p.expected)));
    const reversible = [0, 1, 2, 3].every(i => JSON.stringify(trace[i].states) === JSON.stringify(trace[8 - i].states));
    console.log(slug, { drift, reversible });
    if (drift > 1 || !reversible) process.exitCode = 1;
    const client = await page.createCDPSession();
    for (const direction of [1, -1]) {
      await page.evaluate(() => {
        window.swipeFrames = [];
        function sample(time) {
          window.swipeFrames.push({ y: scrollY, time });
          window.swipeFrame = requestAnimationFrame(sample);
        }
        window.swipeFrame = requestAnimationFrame(sample);
      });
      const start = direction > 0 ? 600 : 60;
      const touch = (type, y) => client.send('Input.dispatchTouchEvent', {
        type, touchPoints: type === 'touchEnd' ? [] : [{ x: 180, y }],
      });
      await touch('touchStart', start);
      for (let i = 1; i <= 12; i++) {
        await touch('touchMove', start - direction * 45 * i);
        await new Promise(resolve => setTimeout(resolve, 16));
      }
      await new Promise(resolve => setTimeout(resolve, 180));
      await touch('touchEnd');
      await new Promise(resolve => setTimeout(resolve, 450));
      const frames = await page.evaluate(() => {
        cancelAnimationFrame(window.swipeFrame);
        return window.swipeFrames;
      });
      const deltas = frames.slice(1).map((f, i) => direction * (f.y - frames[i].y));
      const intervals = frames.slice(1).map((f, i) => f.time - frames[i].time).sort((a, b) => a - b);
      const distance = deltas.reduce((a, b) => a + b, 0);
      const backtrack = Math.max(0, ...deltas.map(d => -d));
      const p95 = intervals[Math.floor(intervals.length * 0.95)];
      console.log(slug, { direction, distance, backtrack, p95 });
      if (distance < 400 || backtrack > 1) process.exitCode = 1;
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
