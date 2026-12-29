# The talk: source and build

The 15-minute group talk "The other half of a quantum computer", Quantum Computing seminar, TH Deggendorf, 9 January 2027: eighteen pages, ten of them built in steps, and nine backups for questions.

## How to read the pages

- **Two colours.** Amber is what the chip says: a slip, a fired check, a frame of hints. Blue is what the reader decides: the decoder, its guess, its number. Everything else is ink or grey.
- **One code.** A frame is a film frame. An error is a black disc with its letter; the decoder's guess is a blue ring with its letter. A fired check is an amber outline with a dot.
- **Where we are.** Beside the page number, most pages name the part of the machine they are about: the chip, the hints or the reader.

## Files

```
index.html   the source: every page drawn in code at 1920 × 1080 from the article's
             own figure code and data
player.html  the player the build pours the pages into
notes.md     what is said on each page, and the field's word for it
heap.png     the drawing on pages 1, 10 and 18
read.png     the drawing on page 17
```

`ORDER` and `BACKUPS` in `index.html` are the one list of pages. Page numbers, notes and references to other pages follow from it.

## Look, present, publish

- **Look:** serve the repository root (`python -m http.server`) and open `talks/quantum/v6/index.html`.
- **Present:** `node tools/qtalk-site.mjs` writes `.shots/deck/quantum-v6/quantum-talk.html`, one file with everything embedded. Right, Space, a click or the wheel: next step. Left: back. G: go to a page number. N: notes. F: full screen. P: presenter mode in two windows. Ctrl+P prints each page once, complete.
- **Publish:** `node tools/qtalk-site.mjs --site` also puts the talk and the teleprompter into `dist/`. `node tools/publish-talk.mjs` puts them online. The full deploy is in [SPEC.md](../../../SPEC.md#publishing).
- **Check:** `node tools/qtalk-diff.mjs <folder of reference frames>` compares every frame of the built talk with your own screenshots of an earlier build. One different pixel fails.

## The drawings

Both drawings were made with an image model, not by hand. The references for `heap.png` were Alexander Rudaev's own line drawing, the line of the Renovate talk's drawings, the article's film-and-cable drawing, and, for the refrigerator's silhouette only, "IBM Q at CES" by Lars Ploughman, CC BY-SA 2.0 ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IBM_Q_at_CES_(39660636671).jpg)). The references for `read.png` were `heap.png` before cleaning, the same Renovate line, and the article's film-and-cable drawing for the computer. The article's opening drawing has its own list of references in [SOURCES.md](../../../articles/other-half/art/SOURCES.md).

`tools/clean-drawing.py` then removed the haze between the strokes, set the strokes to solid ink and doubled the size. The uncleaned drawings are under the tag `archive/quantum-deck-v5` (in `talks/quantum/`: `v5/raw/heap.png` and `v6/raw/read.png`).

**Credit:** "Drawings after a photograph by Lars Ploughman, CC BY-SA 2.0". In the talk it is in the speaker notes of page 1 (press N).

**Open:** whether such a drawing counts as an adaptation of the photograph under the share-alike clause has not been checked. If it does, it would have to be offered under CC BY-SA as well.
