# 32 questions, 30 seconds each

[Rehearsal kit](README.md)

Say your answer aloud first, then open this one. The first sentence is the answer, the rest helps if there is time.

## About the talk

### What limits the network to 24 microseconds per round?

<details><summary>Answer</summary>

It's the size of the model and the hardware it ran on. Nothing in physics fixes that number.

The network runs a large learned model over all the checks, every round.

Google's paper quotes the twenty-four from earlier work. We didn't time it ourselves.

</details>

To show: [slide 14](pictures/14.webp), then [backup 6](pictures/backup-6.webp)

### Is keeping pace the same as answering fast?

<details><summary>Answer</summary>

No. Keeping pace means that the queue doesn't grow.

Live matching on the 72-qubit chip answered about 63 microseconds after the last round. That delay stayed the same over a million rounds.

A fixed delay is a second budget. The first job is to keep pace.

</details>

To show: [slide 14](pictures/14.webp)

### How fast is your own network?

<details><summary>Answer</summary>

Between 14 and 27 microseconds per run, on one laptop core, emulated.

That's a rough timing of an untrained network of the same size. The arithmetic is the same.

It isn't a live decoder, so we don't set it against the chip's clock.

</details>

To show: [backup 8](pictures/backup-8.webp)

### What happens when the chip's noise drifts?

<details><summary>Answer</summary>

We didn't test drift over hours. We expect both to get worse, until matching gets new weights and the network new training.

We only tested a fixed mismatch: one network at eight noise levels. It led plain matching up to 0.6 percent, and from 0.8 percent it fell behind.

</details>

To show: [backup 3](pictures/backup-3.webp), then [backup 8](pictures/backup-8.webp)

### Why train a network if correlated matching wins?

<details><summary>Answer</summary>

In our runs, it isn't worth it.

The argument for a network is a real chip. Errors there can hit two neighbours at once, or push a qubit into a third state.

A learned reader can take that in. The runs in this talk don't show it: they are all simulated.

</details>

To show: [slide 15](pictures/15.webp)

### How sure is your lead at 0.6 percent noise?

<details><summary>Answer</summary>

It's thin. Four of our five networks lead, and the fifth is level.

Taken together, the network is ahead of plain matching.

Correlated matching is still better there.

</details>

To show: [backup 3](pictures/backup-3.webp)

### What would a better decoder change for breaking encryption?

<details><summary>Answer</summary>

Fewer qubits, and less waiting. The algorithm itself gets no faster.

The gain adds up: with each bigger grid, errors fell 2.14 times with the network and 2.04 times with matching.

The two estimates on the backup slide also assume a reader that keeps pace.

</details>

To show: [backup 7](pictures/backup-7.webp), then [slide 13](pictures/13.webp)

### How many qubits would it save?

<details><summary>Answer</summary>

We can't give a number. We haven't recomputed the estimates with another decoder.

Grids grow in whole steps. One error in six is less than one step, so on its own it may not save any.

</details>

To show: [slide 13](pictures/13.webp)

### When will such a machine exist?

<details><summary>Answer</summary>

We don't know, and we take no side on dates.

The estimates assume about one slip in a thousand operations. On Google's 72-qubit chip, two-qubit gates are at about three, and readout at about eight.

</details>

To show: [backup 7](pictures/backup-7.webp)

### Slide 12: why is matching's answer less likely if it has fewer errors?

<details><summary>Answer</summary>

Because the other answer can happen in two ways.

Matching counts a Y as two errors, so it sees two on the left and three on the right.

Each single guess is equally likely. But two of them need the same fix, so that fix is about twice as likely.

</details>

To show: [slide 12](pictures/12.webp)

### Which noise did you assume on slide 12?

<details><summary>Answer</summary>

Five percent per qubit, with a flip, a phase error or both equally often. The checks are never wrong.

With independent flips and phase errors, matching's pick would win.

Real chips have far less noise. We chose five percent so that the effect is easy to count.

</details>

To show: [slide 12](pictures/12.webp), then [backup 1](pictures/backup-1.webp)

### Did you run slide 12 thirty times?

<details><summary>Answer</summary>

No, it's an exact count, scaled to thirty.

Matching's pick is right in 33 percent of the runs that fire these three checks, and the other one in 62 percent.

In the rest, about one run in twenty, neither is right. The 10 and the 19 are rounded.

</details>

To show: [slide 12](pictures/12.webp)

### So is matching usually wrong?

<details><summary>Answer</summary>

No. It picks the less likely answer only on rare patterns.

On the smallest grid, that's 24 of 256 patterns. Together they turn up in fewer than one run in a hundred.

Matching is widely used, because it is fast and close to the best answer.

</details>

To show: [backup 1](pictures/backup-1.webp)

### Why must the reader be fast, if the fix is only made in software?

<details><summary>Answer</summary>

To store a value, it needn't be. The errors are written down, and the result is corrected at the end.

To calculate, it must. Some operations can only go ahead once the decoder has answered.

Google's experiment stored a qubit. It didn't calculate with it.

</details>

To show: [slide 14](pictures/14.webp)

### What exactly is your network?

<details><summary>Answer</summary>

Three layers of 256 units, about 163,000 numbers to learn.

In go the checks that fired in five rounds. Out comes one answer: did the stored value flip, yes or no?

It learned from simulated runs, where the right answer is known.

</details>

To show: [slide 15](pictures/15.webp), then [backup 8](pictures/backup-8.webp)

### What if a check itself is wrong?

<details><summary>Answer</summary>

Then it fires twice: once when the wrong answer appears, and once when the right one is back.

No storing qubit was hit. That's why one round is never enough.

Our own runs include wrong checks. Slides 11 and 12 leave them out, to keep the picture simple.

</details>

To show: [slide 9](pictures/09.webp)

### Slide 12: two different Zs, so how can the fix be the same?

<details><summary>Answer</summary>

If you correct the wrong one of the two, you have a Z on both.

The check beside them sees two, an even number, so nothing fires.

And that pair doesn't change the stored value. So one fix repairs both cases.

</details>

To show: [slide 12](pictures/12.webp)

### Is this also a problem on slower hardware?

<details><summary>Answer</summary>

Probably less. All our numbers are for Google's chip, with a round every 1.1 microseconds.

A machine with slower rounds leaves the reader more time.

We didn't look into other hardware, so we can't give numbers for it.

</details>

To show: [slide 14](pictures/14.webp)

## About the course

### What is the difference between a bit and a qubit?

<details><summary>Answer</summary>

A bit is 0 or 1. A qubit can be a mix of both.

We write it as c0 times ket zero plus c1 times ket one.

The squared sizes of the two numbers add up to 1.

</details>

To show: [slide 6](pictures/06.webp)

### What happens when you measure a qubit?

<details><summary>Answer</summary>

You get 0 or 1, and the superposition is gone.

The chance for each result is the size of its amplitude, squared.

This step can't be undone. All the other steps can.

</details>

To show: [slide 6](pictures/06.webp)

### What is interference, and why do we need it?

<details><summary>Answer</summary>

Amplitudes can cancel each other. Probabilities can't.

A quantum algorithm uses this: wrong answers cancel, and right answers grow.

In the double slit, two ways lead to one spot, and still no light arrives.

</details>

### What does the Hadamard gate do?

<details><summary>Answer</summary>

It turns ket zero into an equal superposition of zero and one.

For ket one it does the same, with a minus sign.

Do it twice, and you are back at the start.

</details>

### What does the Bloch sphere show?

<details><summary>Answer</summary>

It shows one qubit as a point on a ball.

The poles are zero and one. On the equator, both are equally likely.

X, Y and Z turn the ball by 180 degrees. A phase change moves the point around the vertical axis.

</details>

To show: [slide 7](pictures/07.webp)

### Why must quantum gates be unitary?

<details><summary>Answer</summary>

Because every step except measuring can be undone.

For a unitary matrix, the adjoint takes you back.

AND can't be a quantum gate: from output 0, you don't know the input.

</details>

### What does a CNOT gate do?

<details><summary>Answer</summary>

It flips the target qubit if the control qubit is 1.

Do it twice, and nothing has changed.

Error correction uses it too: it carries the answer of a check to an extra qubit.

</details>

### What is entanglement?

<details><summary>Answer</summary>

Two qubits that can't be described one by one.

Example: zero-zero plus one-one, over root two. Measure one, and you know the other.

You can't send a message with it, because you can't choose the result.

</details>

### What does the no-cloning theorem say?

<details><summary>Answer</summary>

You can't copy an unknown quantum state.

You can move it, but then the original is gone.

So we can't store a qubit three times and take a vote. That's why we spread it over a grid.

</details>

To show: [slide 6](pictures/06.webp)

### Why add a third Toffoli gate that only undoes the first?

<details><summary>Answer</summary>

To clean the helper qubit. It goes back to zero.

A dirty helper stays entangled with the rest and disturbs the interference.

So the pattern is: compute, use, undo. It works because the gates are reversible.

</details>

### What is decoherence?

<details><summary>Answer</summary>

A qubit loses its information to the environment.

Heat, crosstalk, faults in the material and cosmic rays can cause it.

In the maths, a pure state becomes a mixed state: one known state becomes a lottery of states.

</details>

To show: [slide 5](pictures/05.webp)

### How do Grover and Shor differ?

<details><summary>Answer</summary>

Grover searches a list. Shor finds the factors of a number.

Grover needs about root n steps, not n. That's a squared speedup.

Shor's gain is almost exponential. That's why it threatens today's encryption.

</details>

### Can a quantum computer solve every hard problem?

<details><summary>Answer</summary>

No, only certain problems get much faster.

Factoring is one of them. It is in the class BQP: quick on a quantum computer.

The hardest problems in NP are believed to be outside it. Nobody has proved that.

</details>

### More qubits bring more decoherence. So why add them?

<details><summary>Answer</summary>

Because below a threshold, the protection grows faster than the errors.

On Google's chip, each bigger grid cut the errors to about half.

Above the threshold, about one slip in a hundred operations, a bigger grid is worse.

</details>

To show: [slide 8](pictures/08.webp)

## The nine backup slides

We show one only if a question needs it. Where a backup says "page 12", it means slide 12.

1. [Where matching picks the less likely answer](pictures/backup-1.webp)
2. [How the network learned](pictures/backup-2.webp)
3. [Our network beat plain matching up to 0.6%](pictures/backup-3.webp)
4. [Correlated matching misses six single errors](pictures/backup-4.webp)
5. [Nvidia builds for this half](pictures/backup-5.webp)
6. [Other labs, other hardware](pictures/backup-6.webp)
7. [What the encryption estimates assume](pictures/backup-7.webp)
8. [Training took minutes; decoding, longer](pictures/backup-8.webp)
9. [What one check does in a round](pictures/backup-9.webp)
