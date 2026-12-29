# Specification

How an article is written, how a figure is built, how the pages are checked and how the site is published. The builder is `lib/build.mjs`, the scroll engine `lib/article.js`, the styles `lib/article.css`. Static files, no framework, no bundler. Node 22 for the build, native ES modules in the browser.

## Layout of the repository

```
lib/build.mjs        builder: articles/<slug>/text.md -> dist/<slug>/index.html
lib/article.css      page, type, tables, print
lib/article.js       scroll engine, source marks, margin scenes
lib/fig.js           drawing helpers shared by all figures
lib/site/            icons and the preview card of the list page
lib/vendor/          the Excalifont typeface and its licence
tools/               checks, screenshots, result data and the talks' builders;
                     each file says at the top what it does
articles/<slug>/     text.md, sources.json, FIGURES.md, data/*.json, figures/*.js, art/*
talks/<talk>/        the two talks: renovate and quantum
dist/                the built site (ignored by Git; the live site is the gh-pages branch)
```

The articles are `renovate` (Innovation Management for AI) and `other-half` (Quantum Computing seminar).

The builder leaves out files in `figures/` whose names start with `_`. `figures/_lab.html` is a test page that shows any figure in any state; its options are listed in `_lab.js`. Serve the repository root to open it, for example with `python -m http.server`.

## Text format

`articles/<slug>/text.md` starts with front matter between two `---` lines, one `key: value` per line.

| Key | Meaning |
| --- | --- |
| `title`, `deck`, `author`, `context`, `status` | Required. The title block of the page. |
| `accent` | Required. `renovate` (green) or `other-half` (blue). |
| `hero` | The opening drawing: `art/<hero>-line.png` and `art/<hero>-field.png`. |
| `summary` | The description for search and link previews, under 160 characters. Without it, the deck. |
| `date`, `modified` | ISO dates for search engines and the sitemap. |
| `keywords`, `seo_title` | Search keywords, and the browser title if it differs from `title`. |
| `card_alt` | The alt text of the preview image `art/card.png`. |
| `kicker`, `short` | Optional: the line above the title, and the short title in the print footer. |
| `draft` | Optional. A page whose `status` starts with "Draft" is kept out of search engines; `draft: false` overrides that. |

The body is Markdown with these additions:

| Syntax | Meaning |
| --- | --- |
| `{{ID ID}}` | The sources of the passage it ends, by id in `sources.json`. On screen one mark that opens them, in print bracketed numbers. An unknown id fails the build. |
| `## 3. Title` | A numbered section. The source list stands at the end, or before a heading that starts with "Appendix". |
| `:::scene <id> [screen] [column] [web]` … `:::` | Passages that scroll beside one pinned figure. `screen`: the whole scene is left out of print. `web`: only its figure is left out of print. `column`: the figure is one column wide in print. |
| `@step n [screen]` | Inside a scene: the step the figure shows from here, counted from 0. `screen` leaves the passage out of print. |
| `@caption …` | Inside a scene: the figure's caption. |
| `:::figure <id> <wide\|column> [fold [summary]]` … `:::` | A figure in the text; the block's text is its caption. `fold` puts it behind a switch on phones and wherever it is taller than the window. A summary that starts with "Show" reads "Hide" while the figure is open. |
| `:::details <summary>` … `:::` | Detail that is folded on screen and open in print. |
| `:::steps [print]` … `:::` | A numbered list drawn as a path. `print` shows it on paper only. |
| `:::margin <id> <n\|off\|end>` | The state of the small margin figure from here on. `off` hides it until its next marker, `end` for good. |
| `@where <label>` | The place the text is about, until the next `@where` or `##` heading. |

Figures are numbered separately for screen and paper, because a scene can be missing on one of them.

`sources.json` maps each id to `title`, `publisher`, `type`, `date` and `url`. `lang` marks the title's language if the builder does not recognise it.

## Figure contract

Each figure is `articles/<slug>/figures/<id>.js`:

```js
export const steps = 5;                       // 1 for a plain figure
export const aspect = { wide: 16 / 10, tall: 4 / 5 };
export const durations = { large: [2.4, 1.8, 2.0] };   // optional: seconds per step
export const stills = [2, 4];                 // optional: the steps shown where the scene is not pinned
export const playLine = 0.6;                  // optional: when a figure in the text starts
export default function mount(el, ctx) {      // builds one <svg> in el
  // ctx: layout ('wide' | 'tall'), print, reduced, data, where, css(name)
  return { set(step, t) {}, destroy() {} };   // t from 0 to 1 inside the step
}
```

- `set` can be called with any step and any `t`, in any order. It must be cheap: while a step plays it runs every frame.
- `durations` has one list per size: `large` for a scene (1.2 to 3 s a step), `medium` for a figure in the text (1 to 2.5 s), `small` for the margin figure (0.6 to 1.5 s).
- Without `stills`, a scene that is not pinned shows one still per step.
- `playLine` is a share of the window height, 0.35 to 0.8: the figure starts once its centre has come up to that line.
- The numbers a figure shows come from `data/<id>.json`, passed in as `ctx.data`. The data names its sources.
- If the data has `rows` with `what`, `us.show`, `de.show` and `why`, the builder also writes them as a table for screen readers.
- `ctx.where` is the current `@where` label. Colours come from `ctx.css(name)`.
- In print the figure is set once, to its last step, complete. If its steps show different things, it draws them all together when `ctx.print` is true.
- SVG only, with a `viewBox`. A drawing that runs below its `viewBox` says how tall it is in `data-content-h`.
- Image files a figure uses are named after it: `art/<id>.png` or `art/<id>-*`. The builder copies no other drawings except the opening drawing and `card.png`.
- A scene can take over the picture of the margin figure: the scene marks its picture with `data-takeover`, the margin figure with `data-anchor`. The page sets `--rail-away` from 0 (margin figure shown) to 1 (gone).

Two switches in the address help with review: `?freeze=<id>:<step>:<t>` holds a figure in one state (several with commas), and `?print=1` shows the print version on screen.

## Design system

- Paper `#FBFBFC`, ink `#15171C`, muted `#5C6370`, hairline `#DADDE3`.
- One accent per article, a line colour and a field colour: `#1F7A54` and `#CDE9D9` for Renovate, `#4254C5` and `#C9D3F7` for The other half.
- Libre Franklin for text, Newsreader for titles and figure notes, JetBrains Mono for numbers and labels. Excalifont is only for the words that belong to a pen mark.
- The line above the title is in small mono capitals with `·` between its parts, for example `INNOVATION MANAGEMENT FOR AI · WS 2026/27`.
- Pages must read well from 320 to 2560 px wide, upright and sideways, with no sideways scrolling. No lettering in a figure is under 11 px on screen or 6.5 pt in print.
- On wide windows a scene's figure is pinned beside its passages. On upright phones and tablets it is pinned above them. Where there is no room for either, the scene is a row of stills. The window sizes are in `MODES` in `lib/article.js` and in section 2d of `lib/article.css`; keep the two the same.
- Figures: thin ink lines, counted units, bars and counts that start at zero. No boxed legends, shadows or gradients. A reader should get the point in five seconds without the caption.
- Tables: no fills, numbers in mono and right-aligned. The builder writes `·` into an empty cell.
- Print: A4, two columns, figures complete, sources numbered at the end.
- En dashes, no em dashes, no emoji.

## Motion

The scroll decides which step is due; time decides how it plays. A scene step takes 1.8 s, a figure in the text 1.4 s and the margin figure 0.9 s, unless the figure sets its own `durations`. A scene step gets less time if its passage is very short. Scrolling back plays a step backwards.

On touch screens a drawing moves only while the page moves.

After a jump, with `prefers-reduced-motion` and in print, figures are shown complete at once.

## Checks

Run `npm install` and `node lib/build.mjs` first. The checks read `dist/` and drive an installed Google Chrome; set `CHROME` to its path if it is not in the usual Windows folder. Results go to `.shots/`, which Git ignores.

```
node tools/shots.mjs <slug> [--quick]   # screenshots, console errors and the print PDF
node tools/shots.mjs <slug> --matrix    # 23 window sizes, upright monitors and wide ones too: overflow, small lettering
node tools/read.mjs <slug>              # passages and figures stay in step, no empty stretches
node tools/motion.mjs <slug>            # every step plays by itself and ends complete
node tools/timing.mjs [slug]            # step times at reading pace
node tools/reading.mjs <slug> [device]  # with a finger, wheel and keys: what is in view when a step starts and ends
node tools/perf.mjs <slug>              # long tasks, layout shift, frame times
node tools/devices.mjs <slug>           # the whole page as sheets, for phones, tablets and laptops
node tools/round.mjs <slug> <folder>    # new build, device sheets and paper pages in one folder
```

`round.mjs` also needs `pdftocairo`, and `timing.mjs --video` needs `ffmpeg` (set `FFMPEG` if it is not on the path). On touch screens a drawing plays only while the page moves, so a script that sets the scroll position sees something else than a reader; `reading.mjs` swipes, turns the wheel and presses keys through the browser's own input. Look at the screenshots and the PDF as well: the tools do not judge whether a drawing is clear.

## Publishing

The site is the `gh-pages` branch. A merge into `main` does not update it.

### The whole site

A full deploy replaces everything online, so run every step from an up-to-date `main`, in this order. The build empties each article's folder in `dist/`, so the talks come after it. The talk builders need Chrome and a network connection for the fonts.

```
node lib/build.mjs
node tools/deck-offline.mjs renovate --site   # Renovate talk
node tools/qtalk-site.mjs --site              # Quantum talk and its teleprompter
node tools/talk-card.mjs                      # link previews of both talks
```

1. Add an empty file `dist/.nojekyll`. The build does not write it. It tells GitHub Pages to serve the files as they are.
2. Compare `dist/` with the current `gh-pages` branch. Only the files you meant to change should differ.
3. Copy `dist/` into a fresh repository, commit it as `site: main <sha> (<what changed>)` and force-push it to `gh-pages`. This replaces the branch and its history.
4. After about a minute, check the live pages, the talks included.

### The Quantum talk alone

`node tools/publish-talk.mjs` builds the talk and its teleprompter from a clean, up-to-date `main`, shows what would change online, and uploads only after you type `yes`. With `--look` it only compares.

### Preview cards

`node tools/cards.mjs` draws the preview cards and icons again. It rewrites all of them (`articles/*/art/card.png` and the files in `lib/site/`), and the bytes change even where the picture does not. Keep the ones you meant to change, restore the rest with `git checkout -- <file>`, then build again.
