# The study book

[Rehearsal kit](README.md) · Jump to: [slides 5 to 12](#part-1-slides-5-to-12) · [the course](#part-2-the-course-in-ten-short-chapters) · [words](#words)

Notes to prepare for the talk and for the questions after it. Part 1 goes through slides 5 to 12 in plain words. Part 2 is the course in ten short chapters, as background for the talk.

How formulas are written here: |0> is "ket zero", |1> is "ket one", sqrt(2) is the square root of two, and |c|^2 is the size of c, squared.

# Part 1: slides 5 to 12

It takes 60 to 90 minutes. Slide 12 is the hardest one: take a pen and draw its table yourself.

A number like "slide 288" means the slides of the lecture.

## The ideas under everything

**A qubit is two numbers.** A normal bit is 0 or 1. A qubit is a mix, written a|0> + b|1>. The numbers a and b say how much of each is inside. They are called amplitudes, and they can be negative. That is why the sign between the two parts matters.

**Measuring gives you one of the two.** You see 0 with chance |a|^2, or 1 with chance |b|^2. After that the mix is gone. If you see 1, the qubit is now 1. You can't go back.

**A qubit can't be copied.** No machine can copy an unknown qubit. So the easy trick of normal computers, "store it three times and take a vote", is not allowed.

**So the value is spread over many qubits.** The smallest example uses three qubits: a|000> + b|111>. These are not three copies. No single qubit has the value. It sits in how the three belong together.

Now ask two questions: "Are qubits 1 and 2 the same?" and "Are qubits 2 and 3 the same?" With no error, both answers are "same". If the middle qubit flips, both answers become "different". You found the error, but learned nothing about a and b. **This is the trick behind this whole part of the talk.** The questions are called checks.

**Two machines work together.** The quantum chip only gives out the answers of the checks. A normal computer reads them and works out which errors happened. The field calls this program the decoder. We call it the reader.

These eight slides tell one story: errors happen (5), you can't look at the qubits (6), there are two kinds of error (7), a bigger grid helps (8), a check shows only changes (9), all checks together make a frame (10), the reader can be wrong without a sound (11), and the usual reader sometimes picks the less likely answer (12).

## Slide 5: A few slips in a thousand

![Slide 5](pictures/05.webp)

**The idea.** Even a good quantum chip makes mistakes. On Google's 72-qubit chip, an operation between two qubits goes wrong about 3 times in 1,000. (Google used two Willow chips. This number is from the smaller one. The 97-qubit grid on slide 8 ran on the bigger one, with 105 qubits.) That sounds small, but useful calculations are very long.

**The numbers.** One estimate for breaking RSA-2048 encryption needs two to three billion costly steps. It assumes better hardware, with one slip in 1,000. Take the smaller number: 2 billion divided by 1,000 is 2 million slips. Each costly step is built from many small operations, so the real number is higher. That is why the slide says "at the very least".

**The one word.** Operation (also called a gate): one step of the calculation. Here, two qubits act on each other.

**If somebody asks:** "Where do these slips come from?" The control is never perfect, and the qubits touch their environment through heat, crosstalk, faults in the material and cosmic rays. Losing information to the environment is called decoherence (slide 288).

## Slide 6: Measuring destroys it

![Slide 6](pictures/06.webp)

**The idea.** We need to find errors, but we are not allowed to look at the qubits that store the value. Looking would end the superposition. So the chip asks a softer question: are these qubits the same, or different?

**Everyday picture.** Two closed envelopes. You ask somebody, "Is the same number in both?" They say yes. Now you know that they match, but you still don't know the number.

**How it is done.** Extra qubits sit between the storing qubits. An extra qubit collects the answer from its neighbours. Then only the extra qubit is measured.

**The one word.** Superposition: a mix of zero and one at once.

**If somebody asks:** "How can a check find an error and not destroy the value?" It measures only the relation between qubits, for example same or different, and never one storing qubit alone. That answer is the same for every stored value, so it tells us nothing about the value and leaves it as it was.

## Slide 7: Flip and phase

![Slide 7](pictures/07.webp)

**The idea.** A normal bit can go wrong in one way: 0 becomes 1. A qubit can go wrong in two ways.

- X, a flip: a|0> + b|1> becomes a|1> + b|0>. The two parts swap.
- Z, a phase error: a|0> + b|1> becomes a|0> - b|1>. Only the sign changes.

If you measure zero or one, a phase error is invisible. The chances are |a|^2 and |b|^2, and a minus sign disappears when you square. But a calculation adds amplitudes together. There, plus and minus decide whether two parts add up or cancel. So a wrong sign gives a wrong result later.

Because there are two kinds of error, there are two kinds of check. A flip check asks if the zeros and ones match. A phase check asks the same kind of question about the signs: |0> + |1> is "plus", |0> - |1> is "minus", and the check asks if the number of minuses is even or odd. It never says which qubit has the minus.

**The one word.** Phase (say "faze"): here, the sign between the zero part and the one part.

**If somebody asks:** "Are there only two kinds? What about small errors in between?" As long as the qubit stays a mix of zero and one, every error on it can be written as a mix of four cases: nothing, X, Z, or both together, which is Y. Measuring the checks forces the error into one of these cases, so two kinds of check are enough.

## Slide 8: Bigger grids

![Slide 8](pictures/08.webp)

**The idea.** Circles store the value, tiles are the checks. Grey tiles look for flips, white tiles for phase errors. The smallest grid has 9 storing qubits, plus one extra qubit hidden in each of its 8 tiles: 17 together. The next has 49, then 97. With each step, the errors fall to about half: 712, then 349, then 171 in 100,000 rounds, read by matching.

**Why bigger is better.** In a bigger grid, more qubits must go wrong in a bad line before the value is lost. On the side-3 grid, any single error can be corrected. On side 5, any two. On side 7, any three.

**Why bigger can be worse.** Every new qubit can also go wrong. If the qubits are bad, the new errors come faster than the new protection. The border between the two cases is the threshold: about one slip in 100 operations.

**The one word.** Distance: the side of the grid, counted in storing qubits. Here 3, 5 or 7.

**If somebody asks:** "More qubits mean more errors. So why does it help?" That is true, and above the threshold a bigger grid really is worse. Below it, the extra protection grows faster than the extra errors, and on Google's chip each step cut the errors to about half.

## Slide 9: Only a change

![Slide 9](pictures/09.webp)

**The idea.** With two qubits, the question was "same or different?". A tile touches up to four qubits, so the question becomes "even or odd?". It is the same idea: same is even, different is odd.

A check does not say "this qubit is broken". It says only "even" or "odd": is the number of errors around me 0, 2, 4, or is it 1, 3? And it fires only when its answer is different from the round before.

**Read the slide.** Left: the answers are even, odd, odd. The check fires once, in round 2. In round 3 the error is still there, but nothing new happened, so it stays quiet. Right: one flip in the middle touches two flip checks. Both change, so both fire. The two phase checks beside it stay quiet, because a flip is not their kind of error.

**Everyday picture.** A door alarm that rings when the door moves. If the door stays open, it does not ring again.

**The one word.** Fire: a check gives a different answer than in the round before.

**If somebody asks:** "Can a check be wrong itself?" Yes. Then it usually fires twice in a row, once when the wrong answer comes and once when the right answer comes back, so the reader has to look at many rounds and not only at one.

## Slide 10: One frame of hints

![Slide 10](pictures/10.webp)

**The idea.** Take all the checks of one round and draw which ones fired. That is one frame, like one picture in a film. The chip makes a new one every 1.1 microseconds. In a tenth of a second, that is about ninety thousand frames.

**What the reader knows.** Only the orange marks. It does not know which qubits were hit, and different errors can give the same marks. So it has to guess, like a doctor who hears the symptoms but cannot look inside.

**What "fix" means.** Nobody repairs the chip in that moment. The reader writes down which errors it believes in, and the result is corrected in software.

**The one word.** Frame: the answers of all checks in one round. We draw only those that changed.

**If somebody asks:** "Is this a real recording?" No, this frame is simulated and enlarged. In the simulation, the inner checks fire about as often as on Google's 2024 chip: 8.6 percent of rounds here, 8.7 percent there.

## Slide 11: The silent mistake

![Slide 11](pictures/11.webp)

**The idea.** Many wrong guesses do no harm. One kind does: when the real errors and the reader's correction together make a line from one edge of the grid to the other edge.

**Step by step.** Go down the column of five qubits.

| Check between | It sees at first | After the reader adds two |
|---|---|---|
| qubit 1 and 2 | 2 flips, quiet | 2 flips, quiet |
| qubit 2 and 3 | 2 flips, quiet | 2 flips, quiet |
| qubit 3 and 4 | 1 flip, **fires** | 2 flips, quiet |
| qubit 4 and 5 | 0 flips, quiet | 2 flips, quiet |

Above qubit 1 is the edge of the grid. No flip check sits there, so nothing can fire.

The reader sees one fired check and looks for the shortest way to an edge. Up, that is three flips. Down, it is two. Two are more likely than three, so the reader writes down those two as flipped and corrects for them in software. But they were fine. The column is now complete, and the stored value has changed.

**Why does a full line change the value?** Think of the three qubits a|000> + b|111>. Flip all three, and you get a|111> + b|000>. The checks still say "same", but zero and one have swapped. A full line across the grid does the same to the stored value.

**The one word.** Logical error: the value stored in the whole grid is wrong, and no check shows it.

**If somebody asks:** "If no check fires, how do you know that it happened?" In a test you store a value that you know, measure it at the end and compare. In a real calculation you would not see it, so the only help is to make it very rare.

## Slide 12: Fewer, but less likely

![Slide 12](pictures/12.webp)

**The situation.** We are back on the smallest grid. Three checks fired: one flip check (the half circle at the left edge) and two phase checks (the two squares). We ask: which errors caused this?

**Matching's answer (left).** Matching looks for the fewest errors. It finds an X in the corner, for the half circle, and a Z in the centre, for the two squares.

**Why does it count a Y twice?** Matching solves two separate puzzles: one for the flip checks and one for the phase checks. A Y is in both puzzles, so it is counted once as an X and once as a Z.

**The other answer (right).** A Y in the same corner explains both checks on the left. One Z on the right side explains the third check. The Z can be the upper one or the lower one. Never both: two errors at the same check cancel, and then that check would not fire.

**How common is each error?** In this example, every qubit has a 5 percent chance of an error, and the checks are never wrong. X, Y and Z are equally common. So a Y is one event, just like an X. (Real chips make far fewer errors. We chose 5 percent to make the counting easy.)

| Count it | Matching's answer | The other answer |
|---|---|---|
| 1. The errors | X and Z | Y and one Z |
| 2. Matching counts | 1 + 1 = 2 | Y counts as 2, so 2 + 1 = 3 |
| 3. Real events | 2 | 2 |
| 4. One exact way, in 30 runs | about 9 | about 9 |
| 5. How many ways? | 1 | 2 (upper Z or lower Z) |
| 6. These ways together | about 9 | about 18 |
| 7. Rarer errors, same fix | about 1 | less than 1 |
| 8. Right, of 30 runs | **10** | **19** |

Where does the 9 come from? Only three exact ways need just two events: one on the left and two on the right. They are equally likely, and together they make about 27 of the 30 runs, so about 9 each. In the other 3 runs, three or more errors happened.

Say it in three sentences:

1. Matching counts the Y as two errors, but it is one event.
2. So one exact way on the right is as likely as the way on the left.
3. But on the right there are two ways, and both need the same fix, so that fix is about twice as likely.

**Why "same fix"?** The two places for the Z sit one above the other, at the small half circle on the right edge. If you correct the wrong one, two Zs are left there. They don't make a line across the grid, and a Z on every qubit of one flip check never changes the stored value. So the reader does not need to know which one it was.

**Everyday picture.** Your friend is late. By bus there is one route, by train there are two. All three routes are equally likely. So "by train" is the better guess, even if you never know which train.

**What the 30 means.** Not 30 tests. It is an exact count, scaled to 30 runs in which exactly these three checks fire. Exactly it is 10.0 and 18.7. In the rest, about one run in twenty, neither answer is right.

**The one word.** Matching: the usual reader. It looks for the likeliest errors that explain the fired checks, flips and phase errors separately. If all errors are equally likely, as here, that means the fewest.

**If somebody asks:** "Why is the answer with fewer errors less likely?" Matching counts a Y as two errors, but here a Y is as common as an X, so each single guess is equally likely. Two of these guesses need the same fix, and together they are about twice as likely as matching's one.

**Be fair to matching.** It is a good reader. It picks the less likely answer only on rare patterns: 24 of 256 on the smallest grid, together in fewer than one run in a hundred.

## Check yourself

Can you answer these without the book?

1. Why does the chip ask "same or different?" and not "zero or one?" Because measuring a storing qubit would destroy its superposition.
2. What is the difference between X and Z? X swaps zero and one. Z changes the sign.
3. Why does a check stay quiet between two flips? It sees two errors, an even number.
4. Why 19 and not 10? Two equally likely ways need the same fix.

# Part 2: the course in ten short chapters

Every chapter ends with three questions. Cover the answers and say yours aloud first.

## Chapter 1: Why quantum, and the numbers behind it

Slides: 1 to 59

**What it is about.** Why anybody wants such a machine, and the small set of maths that the course uses everywhere.

**Why quantum.** You can make a program faster by a fixed factor, for example with better hardware. Or you can change how the work grows when the problem grows. Quantum computers aim at the second, and only for some problems. Example: find one marked item in an unsorted list. A normal computer needs up to n looks. A quantum computer needs about sqrt(n). For 1,000,000 items, that is roughly 1,000 instead of 1,000,000.

**Complex numbers.** They have the form a + bi, with i x i = -1. The size of 3 + 2i is sqrt(9 + 4) = sqrt(13). To get the conjugate, change the sign of the i part: 3 - 2i.

**Matrices.** A state is a column of numbers. An operation is a matrix. To do the operation, multiply. Two special words:

- The adjoint U† ("U dagger"): swap rows and columns, and take the conjugate of every number.
- A matrix is unitary if U†U = I, the matrix that changes nothing. So the adjoint undoes the operation.

**Smallest example.** The Hadamard matrix is H = 1/sqrt(2) times the rows (1, 1) and (1, -1). It is its own adjoint. H times H: the first entry is 1/2 x (1 + 1) = 1, the entry beside it is 1/2 x (1 - 1) = 0. The result is I. Doing H twice changes nothing.

**How it touches our talk.** The X and the Z on slide 7 are two such small matrices.

**Check yourself**

1. Is a quantum computer faster at everything? No, only for certain problems.
2. What is the conjugate of 5 - 2i? 5 + 2i.
3. What does unitary mean in one sentence? The adjoint undoes the operation, so nothing is lost.

## Chapter 2: Systems, from marbles to waves

Slides: 61 to 113

**What it is about.** Three worlds, drawn as points with arrows: one with fixed rules, one with chance, and the quantum one.

**Fixed rules and chance.** The state says where the marbles are. A matrix M says how they move in one time step. The entry in row i, column j belongs to the arrow from j to i: rows are "to", columns are "from". Two steps are M x M. In the world of chance, the entries are probabilities, and every row and every column adds up to 1.

**Quantum.** Now the arrows carry complex numbers, called amplitudes. The matrix must be unitary. The chance to find something is the size of the amplitude, squared.

**Why this is different.** Probabilities can only add up. Amplitudes can cancel. Take 5 + 3i and -3 - 2i. Their squared sizes are 34 and 13. Their sum is 2 + i, with squared size only 5. This is interference.

**Smallest example.** Four points. From 0 you can go to 1 or 2, and from there to 0 or 3.

- With chance, each arrow is 1/2. After two steps: point 3 gets 1/4 + 1/4 = 1/2.
- With amplitudes, each arrow has size 1/sqrt(2), and the arrow from 1 to 3 is negative. After two steps: point 3 gets -1/2 + 1/2 = 0. Point 0 gets 1/2 + 1/2 = 1.

So the quantum ball is surely back at the start. The double slit is the same effect with light: there are two ways to one spot, but the two amplitudes cancel, and no light arrives.

**How it touches our talk.** The sign decides what cancels. That is why the phase error on slide 7 is a real error.

**Check yourself**

1. What is interference? Amplitudes add up or cancel each other.
2. How do you get a probability from an amplitude? Take its size and square it.
3. What must be true for the matrix of a quantum step? It must be unitary.

## Chapter 3: Quantum theory: states and measuring

Slides: 124 to 170

**What it is about.** The rules of the game: how to write a state, what measuring does, and how a state changes in time.

**States.** A state is written as a ket, for example c0|x0> + c1|x1>. If you multiply the whole ket by one number, it is still the same physical state. So we make its length 1. This is called normalizing.

**Smallest example.** Take the amplitudes 2 - 3i and 1 + 2i. The squared sizes are 4 + 9 = 13 and 1 + 4 = 5. Together 18. So the chances are 13/18 and 5/18. To normalize, divide both amplitudes by sqrt(18).

**From one state to another.** Turn a ket on its side and take the conjugate, and you get a bra, written <0|. A bra times a ket is one number: the transition amplitude. If it is 0, the two states are orthogonal, and measuring never takes you from one to the other.

**Observables.** Something that you can measure is a matrix that is its own adjoint (hermitian). Only its eigenvalues can come out as results. After the measurement, the state is an eigenvector for that result. This jump is called collapse.

**A useful example.** Z has the eigenvalues +1 (for |0>) and -1 (for |1>). Now put a Z on each of two qubits and measure the product. |00> and |11> give +1. |01> and |10> give -1. So the state a|00> + b|11> gives +1 for sure, and it does not change.

**Time.** Between measurements, every change is a unitary matrix: new state = U x old state. You can always go back with U†.

**How it touches our talk.** The product of two Z is exactly the question "same or different?" on slide 6.

**Check yourself**

1. Which results can a measurement give? Only the eigenvalues of the observable.
2. Can you undo a measurement? No. You can undo unitary steps only.
3. Why does the check on a|00> + b|11> not destroy the state? The state is already an eigenvector of that check.

## Chapter 4: Two systems together, and entanglement

Slides: 114 to 122 and 171 to 184

**What it is about.** What happens when you put small systems together, and why the quantum case has something new.

**Tensor product.** If one system has 3 states and the other has 2, the pair has 3 x 2 = 6 states. To combine them, multiply every number of the first with every number of the second.

**Smallest example.** First system: (1/3, 2/3). Second system: (1/2, 1/2). Together: (1/6, 1/6, 1/3, 1/3). The sum is 1. The order matters: first times second is not the same list as second times first.

With n qubits you need 2^n numbers. This is why normal computers can't simulate big quantum computers in general.

**Entanglement.** Some states of a pair can't be made in this way. Take (|00> + |11>)/sqrt(2). Try to write it as (a|0> + b|1>) times (c|0> + d|1>). Then a x d must be 0, because |01> is missing. So a = 0 or d = 0. But then |00> or |11> is missing too. It is impossible. Such a state is entangled. A state that can be split is called separable.

**What it means.** Measure the first qubit. You get 0 or 1, each with chance 1/2. The second qubit then gives the same answer, also far away. But you can't choose the answer, so you can't send a message with it.

**How it touches our talk.** The grid stores its value in an entangled state. No single qubit has it.

**Check yourself**

1. How many numbers describe 3 qubits? 2^3 = 8.
2. Is (|00> + |01>)/sqrt(2) entangled? No. It is |0> times (|0> + |1>)/sqrt(2).
3. Can you send a message faster than light with entanglement? No, because you can't choose the result.

## Chapter 5: Bits, qubits and gates that can be undone

Slides: 186 to 226

**What it is about.** From theory to a computer: how qubits are written and which gates are allowed.

**Bits and qubits.** |0> is the column (1, 0) and |1> is the column (0, 1). A qubit is c0|0> + c1|1> with |c0|^2 + |c1|^2 = 1. A normal bit is the special case where one of the two numbers is 0.

**Circuits.** Gates one after the other: multiply the matrices, with the later gate on the left. Gates side by side: use the tensor product.

**Only gates that can be undone.** AND is not allowed on a quantum computer. If its output is 0, the input could be 00, 01 or 10. You can't go back. NOT is fine: do it twice and you are back.

**Smallest example: CNOT** (say "see-not"). It has a control and a target. The target flips only if the control is 1: 00 stays 00, 01 stays 01, 10 becomes 11, 11 becomes 10. Do it twice, and everything is as before.

**Toffoli** has two controls: the target flips only if both are 1. If the target starts at 0, it ends as "x AND y". So AND is possible, but you keep the inputs.

**Why a third Toffoli gate? (slide 220)** We want x AND y AND z. The first gate writes x AND y into a helper that was 0. The second gate uses the helper for the result. Now the helper is dirty. A third gate, the same as the first, sets it back to 0. Example with x = y = z = 1, at the start and after each gate: the helper is 0, 1, 1, 0, and the result is 0, 0, 1, 1. A dirty helper would stay connected with the other qubits and disturb the interference later. Compute, use, undo. This works only because the gates can be undone.

**How it touches our talk.** CNOTs carry the answer "same or different?" to the extra qubit on slide 6.

**Check yourself**

1. Why is AND not a quantum gate? From output 0 you can't find the input.
2. What does CNOT do to |11>? It becomes |10>.
3. Why do we clean the helper? Leftovers disturb the rest of the calculation.

## Chapter 6: Quantum gates and the Bloch sphere

Slides: 227 to 243

**What it is about.** The gates you will meet again and again, and a picture of one qubit.

**Hadamard** (H) makes a superposition: |0> becomes (|0> + |1>)/sqrt(2), called |+>. And |1> becomes (|0> - |1>)/sqrt(2), called |->. Measure either of them: 0 or 1, each with chance 1/2.

**The Pauli gates.** X swaps |0> and |1>. Z leaves |0> as it is and turns |1> into -|1>. Y does both, up to a factor i.

**Smallest example.** Do H, then Z, then H on |0>. H gives |+>. Z changes the sign, so we have |->. H turns |-> into |1>. Together, |0> became |1>. That is X. So X = HZH: after a Hadamard, a phase error looks like a flip.

**Making entanglement.** Start with |00>. H on the first qubit gives (|00> + |10>)/sqrt(2). A CNOT then gives (|00> + |11>)/sqrt(2). Two gates, and the pair is entangled.

**The Bloch sphere.** One qubit is a point on a ball. North pole: |0>. South pole: |1>. On the equator, 0 and 1 are equally likely. How far up or down you are decides the chances. The angle around the ball is the phase. X, Y and Z turn the ball by 180 degrees about their axis. With the angle theta measured from the north pole, the state is cos(theta/2)|0> + e^(i phi) sin(theta/2)|1>. Some texts use half that angle and write cos(theta), as slide 232 does.

**Universal set.** A few gates are enough to build every quantum operation as closely as you like, for example H, CNOT and one suitable phase gate.

**How it touches our talk.** Slide 7 is this chapter. The Y on slide 12 is X and Z together.

**Check yourself**

1. What does H do to |0>? It makes (|0> + |1>)/sqrt(2).
2. Does Z change the chances for 0 and 1? No, only the sign.
3. How do you make an entangled pair? H on one qubit, then a CNOT.

## Chapter 7: No copies, mixed states, decoherence

Slides: 244 to 259

**What it is about.** Two limits of quantum computers, and the maths for "we don't know the state exactly".

**No-cloning.** There is no operation that copies every unknown qubit. Try a CNOT with a target |0>: it copies |0> to |00> and |1> to |11>. But (|0> + |1>)/sqrt(2) becomes (|00> + |11>)/sqrt(2), an entangled pair and not two copies. You can move a state, but then the original is gone. Quantum key distribution uses this: a spy can't copy the qubits without leaving marks.

**Pure and mixed.** A pure state is one ket that we know. A mixed state is a lottery: with some chance it is this ket, with some chance that ket. A superposition is not a lottery, because it can still interfere.

**The density matrix** is a table for such a lottery. **Smallest example:** half |+>, half |->.

- |+> has the table with rows (1/2, 1/2) and (1/2, 1/2).
- |-> has the table with rows (1/2, -1/2) and (-1/2, 1/2).
- The average has rows (1/2, 0) and (0, 1/2).

A lottery of half |0> and half |1> gives the same table. No measurement can tell the two apart.

**Decoherence.** A qubit touches its environment and becomes entangled with it. Seen alone, it goes from pure to mixed. The interference is lost. Slide 257 shows a simple case: somebody sends |+>, and with chance p the sign flips on the way, so |-> arrives.

**How it touches our talk.** No-cloning is why we need a grid and can't take three copies. The case on slide 257 is the phase error on slide 7.

**Check yourself**

1. Why can't we store a qubit three times and vote? It can't be copied.
2. Superposition or lottery: which one can interfere? Superposition.
3. What is decoherence? A qubit loses information to its environment and becomes mixed.

## Chapter 8: Algorithms, and what stays hard

Slides: 261 to 283

**What it is about.** How a quantum algorithm is built, the famous ones, and the limits.

**The recipe.** Start with normal inputs. Make a superposition. Use unitary gates, so that wrong answers cancel and right ones grow. Measure. Results depend on chance, so you often run it many times.

**Smallest example: Deutsch's problem.** A function f takes 0 or 1 and gives 0 or 1. Is f(0) the same as f(1)? A normal computer must ask twice. The quantum way asks once:

- H on |0> gives (|0> + |1>)/sqrt(2).
- Ask f once. It puts a minus sign on every part where f is 1.
- Same: both signs are equal, and a last H gives 0.
- Different: the signs differ, and a last H gives 1.

Deutsch-Jozsa does this for long inputs.

**One Grover step.** Four items, one is marked. All amplitudes are 1/2. First, flip the sign of the marked one: 1/2, 1/2, -1/2, 1/2. The average is 1/4. Second, mirror every number at the average: 1/2 becomes 0, and -1/2 becomes 1. One step, and the marked item is certain. For a long list you need about (pi/4) x sqrt(n) steps. If you do too many, the chance falls again.

**Shor** finds the factors of a big number by finding a period. Example: 7, 49, 343 and so on, divided by 15, leave 7, 4, 13, 1, and then repeat. The period is 4. The number in the middle, 7^2, leaves 4. Now 4 - 1 = 3 and 4 + 1 = 5, and 3 x 5 = 15. Shor needs polynomial time. The best known normal method needs far longer.

**VQE and QAOA** are teamwork: the quantum computer tries a setting, a normal computer improves it, again and again.

**Limits.** P: quick to solve. NP: quick to check. BQP: quick on a quantum computer. Factoring is in BQP. The hardest NP problems, the NP-complete ones, are believed to be outside. Nobody has proved it.

**How it touches our talk.** Slide 5: the billions of steps are Shor's algorithm.

**Check yourself**

1. The four steps of the recipe? Start, superposition, gates, measure.
2. How big is Grover's gain? From about n to about sqrt(n).
3. Can quantum computers solve all hard problems quickly? No, as far as experts believe.

## Chapter 9: Real machines, noise and error correction

Slides: 285 to 312

**What it is about.** What a real quantum computer needs, and why it is so hard to build. Our talk belongs here.

**What a machine needs.** DiVincenzo's list (slide 287): many qubits that you can build, an easy start state, long lifetimes, a universal set of gates, and a way to measure single qubits.

**Decoherence (slide 288).** The qubits lose information to the environment. Causes: heat, crosstalk, faults in the material, cosmic rays. You want to protect the qubits, but you also need to control and read them. These two wishes work against each other.

**Error correction (slide 289).** It needs more qubits, and more qubits bring more decoherence. When is it worth it? **Smallest example:** three qubits, only flips, checks that are never wrong. A vote goes wrong if two or three qubits flip.

- Each flips with chance 1/100: 3 x 0.01 x 0.01 x 0.99 + 0.01^3 = 0.000298. That is about 3 in 10,000, much better than 1 in 100.
- Each flips with chance 6/10: 3 x 0.6 x 0.6 x 0.4 + 0.6^3 = 0.432 + 0.216 = 0.648. Worse than 0.6.

So there is a limit, a threshold. In this toy it is 1/2. In a real grid, where the checks can fail too, it is about 1 in 100.

**Quantum volume (slides 290 to 291).** It is not a count of qubits. It asks how big a square circuit the machine can run well. A value of 256 = 2^8 means 8 qubits and 8 layers.

**Kinds of machine.** Superconducting circuits, ion traps, neutral atoms, light, diamond and more. Google's chip and IBM's chips are superconducting.

**Annealing (slides 299 to 306).** A special machine for one kind of job: find the lowest point in a landscape of energy. It can tunnel through hills. Adiabatic computing is the general idea behind it: change the system slowly, and it stays in its lowest state.

**How it touches our talk.** Slide 289 leaves a question open: is it worth it to add qubits? Slide 8 answers it: yes, below the threshold.

**Check yourself**

1. The problem with error correction? It needs more qubits, and these also go wrong.
2. When does it help anyway? When the qubits are better than the threshold.
3. Can you compare machines by the number of qubits? Not well. Quality and connections matter too.

## Chapter 10: What it could be used for, and codes

Slides: 314 to 333

**What it is about.** Where quantum computing may matter, and how a code finds errors.

**Machine learning (317 to 324).** Data can be classical or quantum, and so can the algorithm. That makes four combinations. A quantum neural network uses quantum circuits with adjustable numbers as layers, and a normal computer trains it. So far there is no practical advantage over normal neural networks.

**Encryption (325 to 326).** Much of today's encryption is safe because factoring is hard. Shor's algorithm would change that on a large, reliable machine. The answer is post-quantum encryption: new methods for normal computers that quantum computers are not known to break. The first three standards came in August 2024. It is urgent already, because somebody can store encrypted data today and open it later.

**Information, sensors, military (327 to 330).** Secure communication, very exact sensors, quantum radar. Whether the radar works in practice is still open.

**Codes.** A code adds extra symbols so that errors can be found. **Smallest example:** send 0 as 000 and 1 as 111. The two words differ in 3 places, so their distance is 3. If 010 arrives, the nearest word is 000. One error is repaired. For qubits, one classical code for flips and one for phase errors can be joined into a quantum code (the CSS method). The surface code, our grid, is of this kind.

**How it touches our talk.** "Take the nearest word" is the idea of matching: look for the fewest errors. Slide 12 shows where this is not enough. Our network is a normal neural network, not a quantum one.

**Check yourself**

1. Is our network a quantum neural network? No. It is a normal one that reads the results of a quantum chip.
2. Why change encryption before the machine exists? Data stored today can be opened later.
3. A code has distance 3. How many errors can it surely repair? One.

## Same word, two meanings

| Word | In the course | In our talk |
|---|---|---|
| Flip | X, Y and Z each turn the sphere by 180 degrees | only X: zero and one swap |
| Phase | any angle around the Bloch sphere | only the sign: plus becomes minus |
| Distance | the number of places where two code words differ | the side of the grid. It is also the shortest line of errors across it |
| Error correction | often one box inside the machine | two parts: checks on the chip, and a reader on a normal computer |
| Measurement | usually the last step | also every 1.1 microseconds, but only on the extra qubits |
| Logical | logic gates such as AND and NOT, and also logical qubits | always about the value stored in the whole grid |

# Words

- **Adjoint** (AJ-oint): swap rows and columns and take the conjugate. Written U†, "U dagger".
- **Amplitude** (AM-pli-tood): the number in front of a ket. Its size squared is the chance.
- **Bloch sphere** (block sfeer): a ball that shows the state of one qubit.
- **BQP**: the problems that a quantum computer can solve quickly, with a small chance of error.
- **Check**: a question to two or four neighbouring qubits: even or odd number of errors?
- **CNOT** (see-not): flips the target if the control is 1.
- **Collapse**: the jump to one definite state when you measure.
- **Correlated matching**: matching that also links flip checks and phase checks.
- **Decoder**: the program that works out the errors from the checks. We say "reader".
- **Decoherence** (dee-koh-HEER-ens): a qubit loses its information to the environment.
- **Density matrix**: the table that describes a mixed state.
- **Deutsch** (doytch): the scientist behind the first small problem where a quantum computer needs fewer questions.
- **Distance**: the side of the grid, in storing qubits: 3, 5 or 7.
- **Eigenvalue** (EYE-gen-value): a number that a measurement can give.
- **Entanglement** (en-TANG-gul-ment): qubits that can only be described together.
- **Fault tolerance**: the calculation stays right although every part can fail.
- **Fire**: a check gives a different answer than in the round before.
- **Frame**: all the checks of one round.
- **Gate**: one operation on qubits, written as a unitary matrix.
- **Grover** (GROH-ver): search in about sqrt(n) steps.
- **Hadamard** (HAD-uh-mard): the gate that makes a superposition from |0> or |1>.
- **Helper qubit**: an extra qubit that collects the answer of a check. Also called ancilla (an-SIL-uh).
- **Hermitian** (her-MISH-un): a matrix that is its own adjoint.
- **Interference** (in-ter-FEER-ens): amplitudes add up or cancel.
- **Ket**: the sign for a state, like |0>.
- **Lambda** (LAM-duh): how many times smaller the errors get when the grid grows by one step.
- **Logical error**: the stored value is wrong, and no check shows it.
- **Logical qubit**: one qubit's value, stored in many real qubits.
- **Matching**: the usual reader. It looks for the likeliest errors, flips and phase errors separately. If all are equally likely, that means the fewest.
- **Mixed state**: a lottery of several states.
- **Neural network** (NYOOR-ul): a program that learns from examples.
- **No-cloning**: an unknown qubit can't be copied.
- **Observable** (ob-ZUR-vuh-bul): something you can measure, written as a hermitian matrix.
- **Pauli gates** (POW-lee): X, Y and Z.
- **Phase error** (faze): the sign between the zero part and the one part changes.
- **Qubit** (KYOO-bit): the quantum version of a bit.
- **Round**: one time in which all checks are asked. On Google's 2024 chip it takes 1.1 microseconds.
- **Shor**: the algorithm that finds the factors of big numbers.
- **Stabilizer** (STAY-buh-lie-zer): the textbook word for a check.
- **Superposition** (super-po-ZI-shun): a mix of zero and one at once.
- **Surface code**: the grid of storing qubits and checks in our talk.
- **Syndrome** (SIN-drohm): the textbook word for the answers of the checks.
- **Tensor product** (TEN-ser): the way to combine two systems into one.
- **Threshold** (THRESH-hold): the error limit. Below it, a bigger grid is better.
- **Toffoli** (TOFF-oh-lee): a gate that flips the target if both controls are 1.
- **Unitary** (YOO-ni-ta-ree): a matrix whose adjoint undoes it.

---

[Rehearsal kit](README.md)
