# Lessons

Short rules learned the hard way in this repository. Each says when it applies, what to do, and where it came from. The method's own lessons are in [PLAYBOOK.md](PLAYBOOK.md), "What the first run taught".

## A merge does not deploy

**Applies when:** a change has to reach https://thd-ai.github.io/ws27-papers/.

The site is the `gh-pages` branch, served by GitHub's legacy Pages build. Merging into `main` changes nothing live. From an up-to-date `main`, run every step below. Skipping one drops part of the site, because the push replaces the whole branch.

1. `node lib/build.mjs`
2. `node tools/deck-offline.mjs renovate --site` (the Renovate talk, `dist/renovate/talk/`)
3. `node tools/qtalk-site.mjs --site` (the Quantum talk, `dist/other-half/talk/`). Without it, the Quantum talk disappears from the site.
4. `node tools/talk-card.mjs` (link previews for both talk pages)
5. Add an empty `dist/.nojekyll`. The build doesn't write it, but the deployed site has always carried it.
6. Compare `dist/` with the current `gh-pages` tree. Only the files you meant to change should differ.
7. Copy `dist/` into a fresh repository, commit it as `site: main <sha> (<what changed>)`, and force-push it to `gh-pages`.

GitHub's pages-build-deployment run then takes 25–45 s. Check the live pages afterwards, and check that `/other-half/talk/` still loads.

Source: the postpaid wording fix of 14 December 2026 (PR 49, deployed as gh-pages 09f5372).

## `tools/cards.mjs` rewrites every card

**Applies when:** one social card needs regenerating.

`node tools/cards.mjs` re-renders all the cards and the icons, and the bytes differ even where nothing changed. Keep only the card you meant to change and restore the rest before staging:

```
git checkout -- articles/other-half/art/card.png lib/site/card.png lib/site/favicon.svg
```

Then rebuild, so `dist/` carries the card you kept.

Source: the postpaid wording fix of 14 December 2026 (PR 49).
