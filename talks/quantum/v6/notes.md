# Speaker notes

What the slides no longer say, so the speakers do. One field term per page, said once, out loud. Each row belongs to the page with that id in `index.html`; `{p9}` in a note becomes that page’s number. Rows marked `+` are said only in the deck with the block “Who writes the reader?”, after the page's own row; `w1`, `w2` and `b11` exist only there.

| Page | Say | The field's word |
|---|---|---|
| p1 | (Credit, for the page and if asked; not on the slide.) The drawing here and on pages {p9} and {p17} was made with an image model from Alexander Rudaev's own line reference; the refrigerator is after a photograph by Lars Ploughman, "IBM Q at CES", CC BY-SA 2.0 (Wikimedia Commons). | |
| p2 | Google, December 2024. The headline was speed: under five minutes against 10 septillion years, a benchmark with no known use. The errors are counted in the stored value, per 100,000 rounds of checks, read by matching, Google's standard decoder. | error suppression |
| m1 | The map: the chip asks its checks every round, each round gives a frame of hints, an ordinary computer reads them and decides the fix. Everything after this is about the right half. | decoder |
| p3 | Same chip, same data; only the decoder changed. 143 is the number in the paper's abstract. The network is of AlphaQubit's design, trained on simulations, then on the chip's data. | neural decoder |
| p4 | The estimates for breaking today's encryption assume about 1 slip in 1,000 and two to three billion costly steps. Without error correction, such hardware cannot finish. | physical error rate |
| p5 | Measuring a qubit destroys the mix. So the chip never measures the qubits that store; it measures checks between them. The flip shows up, and nobody looked at a qubit. The same idea as the parity bits in ECC memory. On the chip, a check asks four neighbours at once: even, or odd? | stabilizer measurement |
| p6 | a and b: how much of each; physicists write a&#124;0⟩ + b&#124;1⟩. Measuring 0 or 1 can't see a phase error, but it changes what a calculation gives. From here on, X is a flip and Z a phase error. | Pauli errors |
| p7 | Distance: the side of the grid; that many flips in a line change the value unnoticed. Willow's three grids, 17, 49 and 97 qubits. | surface code, threshold |
| p8 | 9 storing qubits, 8 checks. Shaded checks ask about flips, open ones about phase errors; a flip doesn't move the phase checks. | detection event |
| p9 | Nothing has read these hints yet. The frame is simulated to fire as often as Google's chip, at distance 7. | syndrome |
| p10 | Three of five, more than half, fool the decoder. The decoder adds the shortest fix; together they cross the grid, so the value changed and no check fires. | logical error |
| p11 | Left: what matching picks; right: the likelier answer, from the same fired checks. On the right it is Y with one Z or the other, never both: either Z fires the same checks, and either one is the same fix. 5% error per qubit, set high so the effect can be counted; the checks are taken as never wrong. X a flip, Z a phase error, Y both at once; blue rings are a decoder's guess. Matching counts a Y as two errors, so it picks the left. In 30 runs, matching's pick was right 10 times, the likelier one 19. | maximum likelihood |
| p12 | A better decoder buys part of what a bigger grid buys, with no new qubits. The distance-9 number is our estimate: 171 ÷ 2.04. | error suppression factor |
| p13 | Google's 2024 network, the one behind the 143. Three frames later about 62 are waiting. So both 171 and 143 were read afterwards; a simpler matching ran live on a 72-qubit chip and kept pace. Faster networks are claimed in a preprint, not yet reviewed. | backlog |
| p14 | Our own runs: a small three-layer network, distance 5, noise 0.5%. Learning beat plain matching, not the free one; correlated matching is free to download and still about a fifth ahead. Why try at all: a network can learn a real chip's quirks, and that is still untested. | neural decoder |
| p15 | Distance 3 and 5, the same noise on every operation. | circuit-level noise |
| p16 | The goal is one answer per round, in time. | real-time decoding |
| p17 | The open question, then questions. | |
| m1+ | The pen note, "someone writes this": the decoder is a program, and somebody has to write it. Said once here, answered on page {w1}. | |
| w1 | The reader is a program. For every frame it looks at the checks that fired, finds the likeliest error and sends the fix. Somebody has to write it, and more and more often that somebody is a coding agent. New hardware can bring a new language: this one is Rhyme, and the agent has hardly seen it. So we cover the language and uncover a little at a time: from nothing, through the function signatures and the reference, to all its public documentation. What it writes for us are small programs, not a whole decoder yet. | in-context learning |
| w2 | (Placeholder: written with the claim, from the results.) | pass rate |
| p15+ | The study: one agent family, small tasks, few runs of each. It says nothing about other agents, or about a whole decoder. | |
| p16+ | The note from page {m1}, answered: and someone has to write it. | |
| p17+ | Two open questions, one about the reader and one about its writer. | |
| b11 | An exact task has one right answer, so every shot must give it. The others have a spread; the distance is half the sum of the differences. For Grover's search over 8 values, two rounds is right; one or three miss the limit. | total variation distance |
