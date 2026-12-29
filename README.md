# WS27 papers

Two long-form articles and two talks from the winter semester 2026/27 at TH Deggendorf. Each article is one web page that tells its argument as you scroll, and prints as a two-column paper with Ctrl+P.

| Topic | Course | Read | Talk |
| --- | --- | --- | --- |
| Renovate, don't repaint | Innovation Management for AI, by Alexander Rudaev | [article](https://thd-ai.github.io/ws27-papers/renovate/) | [slides](https://thd-ai.github.io/ws27-papers/renovate/talk/) |
| The other half of a quantum computer | Quantum Computing seminar, group work | [article](https://thd-ai.github.io/ws27-papers/other-half/) | [slides](https://thd-ai.github.io/ws27-papers/other-half/talk/) |

The Quantum article is group work and needs the group's agreement before it is published for good. Both articles are drafts for review and are kept out of search engines.

## How it is put together

- `articles/<slug>/`: text, sources, figure data, figure code and drawings.
- `talks/`: slides and speaker notes; [`talks/quantum/rehearsal/`](talks/quantum/rehearsal/README.md) is the speakers' practice kit.
- `lib/`: the page builder, styles and scroll engine.
- `tools/`: checks, data scripts and talk builders.

[SPEC.md](SPEC.md) describes the text format, the figure rules, the checks and how to publish.

## Build

With Node 22:

```
npm install
node lib/build.mjs     # writes the articles to dist/
node tools/serve.mjs   # http://localhost:8822/
```

The checks and talk builders also need Google Chrome. Set `CHROME` to its path if it is not in the usual Windows folder.

## What was checked

AI assistants checked the texts against their sources, and one wrote second scripts to check the Quantum results. The pages were looked at in desktop, phone and print sizes.

That is not peer review, and at the time of these drafts nobody but the authors had read them. The raw Quantum result files are not in this repository, so those numbers can't be recomputed from here alone.

## How it was made

Research, code, drafts, figures and reviews were done with AI assistants. The authors chose the questions and are responsible for every claim. An image model made the pen drawings, from Alexander's own line drawing and, for some, photographs.

Credits and licences: [Renovate](articles/renovate/art/SOURCES.md), [Quantum](articles/other-half/art/SOURCES.md). The Quantum opening drawing follows a photograph by Lars Ploughman, CC BY-SA 2.0. Whether share-alike applies to the drawings is undecided. The Excalifont typeface is under the [Open Font License](lib/vendor/excalifont/OFL.txt). The licence of the Virgil font in the film drawing [has not been settled](articles/other-half/art/SOURCES.md). The repository has no licence of its own yet.
