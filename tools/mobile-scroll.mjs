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
      const playback = await page.evaluate(async () => {
        const p = window.__engine.players.find(({ slot }) => slot.role === 'still'
          && slot.state > 0 && slot.handle && slot.frame.getBoundingClientRect().height > 0);
        const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
        const move = async pixels => { scrollBy(0, pixels); await frame(); await frame(); };
        await move(p.slot.frame.getBoundingClientRect().top - innerHeight / 2);
        const start = p.pos;
        await move(160);
        const flick = p.pos;
        for (let i = 0; i < 10; i++) await move(2);
        const forward = p.pos;
        await new Promise(resolve => setTimeout(resolve, 400));
        const paused = p.pos;
        await move(-2);
        const reverse = p.pos;
        for (let i = 0; i < 35; i++) await move(-2);
        return { start, flick, forward, paused, reverse, rewound: p.pos };
      });
      console.log(slug, playback);
      const { start, flick, forward, paused, reverse, rewound } = playback;
      if (!(flick > start && flick - start < 0.1 && forward > flick && forward < 1 &&
        paused === forward && reverse < paused && reverse > 0 && rewound === 0)) process.exitCode = 1;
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
        trace.push({ y: scrollY, expected: y + offset });
      }
      await new Promise(resolve => setTimeout(resolve, 650));
      trace.push({ y: scrollY, expected: y });
      return trace;
    }, y);
    const drift = Math.max(...trace.map(p => Math.abs(p.y - p.expected)));
    console.log(slug, { drift });
    if (drift > 1) process.exitCode = 1;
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
