# Speaker notes

What the slides no longer say, so the speakers do. One field term per page, said once, out loud. Each row belongs to the page with that id in `index.html`; `{p9}` in a note becomes that page’s number.

| Page | Say | The field's word |
|---|---|---|
| p1 | Credit: the drawing here and on pages {p9} and {p17} was made with an image model from Alexander Rudaev's own line reference; the refrigerator is after a photograph by Lars Ploughman, "IBM Q at CES", CC BY-SA 2.0 (Wikimedia Commons). | |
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
| p11 | Left: what matching picks; right: the likelier fix, from the same fired checks. X a flip, Z a phase error, Y both at once; blue rings are a decoder's guess. On the right it is Y with one Z or the other, never both: either Z fires the same checks. The noise is depolarising: 5% per qubit in total, and a flip, a phase error or both come equally often. So each of the three guesses, one on the left and two on the right, is equally likely. But the two on the right are the same fix: they differ only by a pair of Zs that leaves the stored value untouched. So the right fix is about twice as likely. Matching misses that, because it counts a Y as two errors: two on the left, three on the right. Of 30 runs that fire exactly these checks, matching's pick is right in about 10 and the likelier one in about 19; in the remaining one, neither is. That is computed exactly, not sampled. 5% is more than on good hardware, but the two-to-one ratio stays almost the same at lower rates. The checks are taken as never wrong. | maximum likelihood |
| p12 | A better decoder buys part of what a bigger grid buys, with no new qubits. The distance-9 number is our estimate: 171 ÷ 2.04. | error suppression factor |
| p13 | Google's 2024 network, the one behind the 143. Three frames later about 62 are waiting. So both 171 and 143 were read afterwards; a simpler matching ran live on a 72-qubit chip and kept pace. Faster networks are claimed in a preprint, not yet reviewed. | backlog |
| p14 | Our own runs: a small three-layer network, distance 5, noise 0.5%. Learning beat plain matching, not the free one; correlated matching is free to download and still about a fifth ahead. Why try at all: a network can learn a real chip's quirks; these runs don't show that. | neural decoder |
| p15 | Distance 3 and 5, the same noise on every operation. | circuit-level noise |
| p16 | The goal is one answer per round, in time. | real-time decoding |
| p17 | The open question, then questions. | |
