// Puts the Quantum talk, its link preview and its teleprompter on the site: builds them from main, shows what would
// change online, and uploads only after a typed "yes". Nothing else on the site is touched.
//   node tools/publish-talk.mjs [--look]     --look: build and compare, never ask, never upload
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), SITE = join(ROOT, '.shots', 'publish');
const PAGES = ['other-half/talk/index.html', 'other-half/talk/teleprompter/index.html', 'other-half/talk/card.png'], LIVE = 'https://thd-ai.github.io/ws27-papers/';
const git = (dir, ...a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).trim();
const stop = (why) => { console.log(`\nStopped, nothing was published: ${why}`); process.exit(1); };
const look = process.argv[2] === '--look';
if (process.argv.length > 3 || (process.argv[2] && !look)) stop('the only option is --look.');

// 1. main, clean and up to date: what goes online is what everybody can read in the repository
git(ROOT, 'fetch', '-q', 'origin');
const head = git(ROOT, 'rev-parse', 'HEAD');
if (!look) {
  if (git(ROOT, 'branch', '--show-current') !== 'main') stop('this is not the branch main. First: git switch main');
  if (git(ROOT, 'status', '--porcelain', '--untracked-files=no')) stop('there are changes that are not committed.');
  if (head !== git(ROOT, 'rev-parse', 'origin/main')) stop('main is not up to date. First: git pull --ff-only');
}

// 2. build
console.log('Building the slides, about a minute ...');
execFileSync(process.execPath, [join(ROOT, 'tools', 'qtalk-site.mjs'), '--site'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
// the picture and the title that a link to the talk shows in a chat
execFileSync(process.execPath, [join(ROOT, 'tools', 'talk-card.mjs'), 'other-half'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });

// 3. the site as it is now, in a folder of its own, with the new pages in it
const clear = () => { try { git(ROOT, 'worktree', 'remove', '--force', SITE); } catch { rmSync(SITE, { recursive: true, force: true }); git(ROOT, 'worktree', 'prune'); } };
if (existsSync(SITE)) clear();
git(ROOT, 'worktree', 'add', '-q', '--detach', SITE, 'origin/gh-pages');
try {
  for (const p of PAGES) { mkdirSync(dirname(join(SITE, p)), { recursive: true }); copyFileSync(join(ROOT, 'dist', p), join(SITE, p)); }
  git(SITE, 'add', '-A');
  const changed = git(SITE, 'diff', '--cached', '--name-only').split('\n').filter(Boolean), odd = changed.filter((f) => !PAGES.includes(f));
  if (odd.length) { console.log(odd.join('\n')); throw new Error('these files would change too, and they should not'); }
  if (!changed.length) { console.log('\nThe site already has exactly this. Nothing to do.'); process.exitCode = 0; }
  else {
    console.log(`\nWould change online:\n  ${changed.map((f) => LIVE + f.replace('index.html', '')).join('\n  ')}`);
    console.log(`Built from: ${git(ROOT, 'log', '-1', '--format=%h %s')}`);
    let yes = false;
    if (!look) { const rl = createInterface({ input: process.stdin, output: process.stdout }); yes = (await rl.question('\nType yes to put this online, anything else to stop: ')).trim().toLowerCase() === 'yes'; rl.close(); }
    if (!yes) console.log('\nNothing was published.');
    else {
      const before = git(SITE, 'rev-parse', '--short', 'HEAD');
      git(SITE, 'commit', '-q', '-m', `site: the Quantum talk and its teleprompter, main ${head.slice(0, 7)}`);
      git(SITE, 'push', '-q', 'origin', 'HEAD:gh-pages');
      console.log(`\nPublished. It is online in about a minute:\n  ${PAGES.filter((f) => f.endsWith('.html')).map((f) => LIVE + f.replace('index.html', '')).join('\n  ')}\n\nThe site before this was ${before}. If something looks wrong, say so: one revert on gh-pages brings it back.`);
    }
  }
} catch (e) { clear(); stop(e.message); }
clear();
