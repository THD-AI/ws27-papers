# Figures for "The other half of a quantum computer"

What a reader should take from each figure in five seconds, where its data comes from, and what it must not claim. The article is `text.md`; how a figure is built is in `SPEC.md`.

`clock` and `suppression` are copied by hand from the cited papers. `film` is written by `tools/film-sim.py`, the other data files by `tools/other-half-data.mjs`; never edit those by hand. `data/results-summary.json` is not a figure: it holds the group's own numbers used in the text.

## Honesty rules

These come before looks.

- The group's own results and Google's never share a plate or an axis. Each figure says whose numbers it shows.
- Everything of ours in this article is simulation, counting or arithmetic. No figure says what our decoders would do on a real chip.
- Our measured results are shown with 95% intervals, never as an average without the seeds behind it, and with the number of seeds. Seeds run later as a repeat are drawn like the others.
- A claim that has not been reviewed is drawn dashed and open-ended, with the word "claimed".
- An unknown value is left out or named as unknown, never estimated. No curve runs past its last point.
- Use the text's words: storing qubit, helper, check, fires, flip, phase error, round, run, example, noise level. Not: data qubit, ancilla, stabilizer, syndrome, shot, detector, physical error rate. File names may keep the technical words.
- X is a flip, Z a phase error, Y both at once. The key stands in `lattice`.

## `qubits` (margin, 5 states)

One protected qubit takes many real ones: 17, 49, 97 and 161 at distances 3, 5, 7 and 9. Data: `data/qubits.json`, arithmetic. The checks lit at distance 7 are the simulated round that `film` holds up.

## `film` (scene, 3 steps)

All that leaves the chip each round is the answers of its checks. They hint at where something happened and of which kind, not at which qubits were hit. Data: `data/film.json`, a seeded simulation, not a recording from a chip. A rule in `figures/film-rule.js` picks the rounds shown.

## `line` (figure, column)

Three real errors fire one check, the decoder adds two more, and the line crosses the grid without any check firing. Data: `data/line.json`, a constructed example, not a measurement. Only the checks for flips are drawn, and a note says so.

## `syndromes` (figure, wide)

In 24 of the 256 patterns of fired checks, the standard decoder's answer is less likely than another. Data: `data/syndromes.json`, our own exact count at distance 3, with a 5% chance of an error per storing qubit and checks that are never wrong.

- Always say how rare the 24 are: about 0.9% of cases, while in 63% no check fires. Otherwise matching looks worse than it is.
- On 144 more patterns two or more answers are exactly as likely. No decoder can do better there, so they are not marked.
- The example is one of 8 equally frequent patterns among the 24, never "the most frequent".

## `lattice` (scene, 6 steps)

Only the checks next to an error fire, and along a line only its ends. The same three fired checks have two explanations: plain matching's is right one time in three, the other about six times in ten. Data: `data/lattice.json`, counted under the same conditions as `syndromes`. Never write "wrong" on plain matching's answer: it is the less likely one, and still right a third of the time.

## `suppression` (figure, column)

On Google's chip each larger grid roughly halved the errors, and the network's errors fall a little faster than matching's. Data: `data/suppression.json`, Google's measurements (GQA-2024), none of ours. Both decoders read the same data at each distance, but each distance is its own recording. Nothing is extrapolated to distance 9.

## `clock` (scene, 5 steps)

The chip finishes a round of checks every 1.1 millionths of a second. The 2024 network needs 24 for each and falls further and further behind; the live matching decoder keeps pace; a 2025 preprint claims a network that does too. Data: `data/clock.json`, from GQA-2024 and AQ2-2025.

- **24 and 63 are different kinds of number.** 24 is the time the network needs for one round, quoted by Google's paper from earlier work. 63 is the average delay between the last round of a run and the live decoder's answer, however long the run. Never draw them as two lengths of one kind: the decoder that keeps pace would look like the slower one. The 63 is always labelled "answer after the last round, average".
- The time the live decoder needs per round is not known to us, so no length is drawn for it.
- 269 (network, afterwards) against 350 (matching, live) is not network against matching alone: Google's best matching decoder, also run afterwards, reached 270. The text says so; the figure doesn't draw it.
- Don't write "simulated data" on the preprint's lane: whether the timing itself ran on simulated data could not be verified.

## `learning` (scene, 3 steps)

At distance 3 the network ends below both versions of matching. At distance 5, after the same 66 million examples, it is above both; after about 250 million it is below plain matching and above correlated matching. Data: `data/learning.json`, our own runs at a noise level of 0.5%.

- The lead over correlated matching at distance 3 isn't claimed as a win: six single errors cost that decoder about as much (text, "A finding we didn't plan for"). Say "in our setup", never a fault of the library; a preprint of October 2026 describes this kind of failure (HMNF-2026).
- Runs are five rounds long at distance 5 and three at distance 3: not comparable across distances.
- The 250-million runs were trained from scratch; they don't continue the 66-million runs.
- The last fifth of each run lowers the learning rate, which bends the curves down. Don't smooth that away, and don't draw where the network "would" reach correlated matching.
- Curve points are scored on 1 million runs per seed, levels and end values on 2 million, so a crossing read off a curve is less sharp.

## `noise` (figure, wide)

At the lowest noise level the network is level with correlated matching. As noise grows it falls behind it, and at the two highest levels it is behind plain matching too. Data: `data/noise.json`, our own long runs at distance 5.

- Each panel has its own scale from zero, so heights can't be compared between panels.
- "Level", "ahead" and "behind" compare the 95% intervals of the pooled values. These leave out the spread between seeds, so the seeds are drawn too.
- At 0.6% only four of five seeds are ahead of plain matching. The network never saw the 0.1% level in training. The figure says both.

## Opening drawing

`art/hero-line.png` and `art/hero-field.png`: a quantum computer's refrigerator, joined by one line to two servers. It carries no data. Credit and licence are in `art/SOURCES.md`.
