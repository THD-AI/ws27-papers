# The script

[Rehearsal kit](README.md) · Jump to: [slide 1, Alex](#slide-1-the-title) · [**slide 5, second speaker**](#slide-5-a-few-slips-in-a-thousand) · [slide 13, Alex](#slide-13-one-error-in-six)

The same words as in the [teleprompter](https://thd-ai.github.io/ws27-papers/other-half/talk/teleprompter/), with the picture for every click. They are a draft: each of us says them in our own way. Only the numbers and the names stay.

| Sign | What it means |
|---|---|
| **bold line** | the one point of the slide, said slowly |
| 👉 | point there |
| ✋ | do that with your hand |
| **Click.** | one press. The next picture is what the screen shows then |
| ↗ ↘ | the voice goes up or down at the end |
| ⏸ | silence for that long |
| ➡️ | the bridge: say it, then go to the next slide |

## Slide 1: The title

**Alex** · about 45 seconds · starts at 0:00

![Slide 1, picture 1 of 1](pictures/01.webp)

**A quantum computer has two halves, and one of them is an ordinary computer.**

👉 *the fridge*

This fridge is the half you see in the news.

👉 *along the film, left to right*

The other half reads everything that comes out of it.

So here's our question: can it keep up? ↗

Short answer: Google's network from 2024 couldn't. ↘

I start and I finish. In between, [name] takes you inside the chip.

➡️ Let's start with a headline you may have seen.

**If you get stuck:** two halves · one is ordinary · can it keep up? · who speaks when

---

## Slide 2: Willow's real news

**Alex** · about 37 seconds · starts at 0:45

![Slide 2, picture 1 of 1](pictures/02.webp)

**Willow’s real news wasn’t the speed.** ↘

In December 2024, Google showed a chip called Willow.

👉 *the headline, on the left*

The headline was the speed: under five minutes, against ten septillion years.

But that benchmark has no known use.

👉 *down the three bars*

The real news is over here: each bigger grid halved the errors.

➡️ And the chip didn't do that alone. Something has to read it.

**If you get stuck:** the headline: speed · underneath: errors · halved, and halved again

---

## Slide 3: Two machines

**Alex** · about 42 seconds · starts at 1:22

![Slide 3, picture 1 of 4](pictures/03-1.webp)

**A quantum computer is two machines.**

👉 *the grid*

First, the chip: qubits, and checks between them.

**Click.**

![Slide 3, picture 2 of 4](pictures/03-2.webp)

👉 *along the frames*

Every round, it sends out a frame of hints.

**Click.**

![Slide 3, picture 3 of 4](pictures/03-3.webp)

👉 *the blue box*

An ordinary computer reads them. The field calls it a decoder. We call it the reader.

**Click.**

![Slide 3, picture 4 of 4](pictures/03.webp)

And it works out the fix.

👉 *the blue bracket*

This half is our talk.

➡️ So does it matter who does the reading? ↗

**If you get stuck:** the chip · the hints · the reader · the fix

---

## Slide 4: Same recordings, two readers

**Alex** · about 48 seconds · starts at 2:04

![Slide 4, picture 1 of 2](pictures/04-1.webp)

**Same recordings, a second reader.**

👉 *171*

Google first used matching, its best decoder that works by rules.

In a hundred thousand rounds, the stored value went wrong one hundred seventy-one times.

**Click.**

![Slide 4, picture 2 of 2](pictures/04.webp)

👉 *from 171 to 143*

Then with a neural network, a program that learns from examples. One hundred forty-three. ↘

⏸ *2 seconds of silence*

Same chip, same data. Only the reader changed.

➡️ So what goes wrong down on the chip? [name] shows you.

**If you get stuck:** matching: 171 · network: 143 · only the reader changed

---

## Slide 5: A few slips in a thousand

**Second speaker** · about 54 seconds · starts at 2:52

![Slide 5, picture 1 of 3](pictures/05-1.webp)

Thanks, Alex.

**Even good hardware slips a few times in a thousand.**

A thousand operations between two qubits, one square each.

**Click.**

![Slide 5, picture 2 of 3](pictures/05-2.webp)

👉 *the three circles*

On Google's smaller chip, about three of them go wrong.

**Click.**

![Slide 5, picture 3 of 3](pictures/05.webp)

But take a real job, like breaking today's encryption.

👉 *the billions*

One estimate says two to three billion costly steps.

👉 *millions*

Even with better hardware than this, that's millions of slips.

And a single one can spoil the answer. ↘

➡️ So the chip has to find its own errors. But it isn't allowed to look.

**If somebody asks**

- **operation:** One step of the calculation. Here: two qubits act on each other
- **costly step:** A step that takes much more time and many more qubits than the others
- **RSA-2048:** A common way to lock data on the internet

**If you get stuck:** 1,000 operations · 3 slips · a real job: billions of steps · millions of slips

---

## Slide 6: Measuring destroys it

**Second speaker** · about 35 seconds · starts at 3:46

![Slide 6, picture 1 of 1](pictures/06.webp)

**Measuring a qubit destroys its superposition.**

You know that from the lecture.

👉 *left circle to right circle*

So while it runs, the chip never measures the qubits that store the value.

👉 *the orange sentence at the bottom*

It asks a check between them: same, or different? ↗

That shows an error, and the stored value stays hidden.

➡️ And there are two kinds of error to look for.

**If somebody asks**

- **superposition:** Zero and one at once. Measure it, and only one of them is left

**If you get stuck:** you know this · never measure those · ask: same or different?

---

## Slide 7: Flip and phase

**Second speaker** · about 45 seconds · starts at 4:21

![Slide 7, picture 1 of 2](pictures/07-1.webp)

**Two ways to go wrong: a flip, and a phase error.**

You know both as gates, X and Z. Here, they happen by accident.

👉 *the X*

X is a flip: zero and one swap.

**Click.**

![Slide 7, picture 2 of 2](pictures/07.webp)

👉 *the Z*

Z is a phase error: the plus becomes a minus.

👉 *plus on the left, minus on the right*

You can't see that by measuring zero or one.

➡️ So there's a second kind of check, for the sign. And all the checks sit on a grid.

**If somebody asks**

- **a and b:** On the slide: how much zero and how much one is in the qubit
- **phase:** The sign between the zero part and the one part

**If you get stuck:** X: a flip · Z: the sign · a check for each

---

## Slide 8: Bigger grids

**Second speaker** · about 48 seconds · starts at 5:06

![Slide 8, picture 1 of 3](pictures/08-1.webp)

**Bigger grids help, once qubits are good enough.**

👉 *the small grid*

Willow's smallest grid. The nine circles store the value, the eight tiles are the checks.

Grey tiles look for flips, white ones for phase errors.

Its side is called the distance: here, three.

**Click.**

![Slide 8, picture 2 of 3](pictures/08-2.webp)

👉 *the middle grid*

Forty-nine qubits: about half the errors.

**Click.**

![Slide 8, picture 3 of 3](pictures/08.webp)

👉 *the big grid*

Ninety-seven: about half again.

👉 *the grey line under the title*

But this only works below a threshold, about one slip in a hundred operations.

➡️ Now let's look at one single check.

**If somebody asks**

- **17 qubits:** Nine that store, plus one hidden in each of the eight tiles
- **threshold:** The limit. Below it, bigger is better. Above it, bigger is worse

**If you get stuck:** circles store, tiles check · half, and half again · only below a threshold

---

## Slide 9: Only a change

**Second speaker** · about 50 seconds · starts at 5:54

![Slide 9, picture 1 of 2](pictures/09-1.webp)

**The checks never see the qubits, only a change.**

👉 *round one, two, three*

For a whole tile, the answer is even or odd. Here: even, odd, odd.

It fires only in round two, where the answer changed.

**Click.**

![Slide 9, picture 2 of 2](pictures/09.webp)

👉 *the X in the middle*

Now one qubit flips, in the middle.

👉 *the two orange squares*

The two flip checks beside it fire. The reader works out which qubit it was.

And a check can be wrong itself, so one round is never enough.

➡️ The reader needs the whole film, one frame a round.

**If somebody asks**

- **even / odd:** "same or different" for more than two qubits: is the number of errors around it even (0, 2, 4) or odd (1, 3)?
- **round three:** Still the same old error, nothing new. So the check stays quiet

**If you get stuck:** even, odd, odd · fires on a change · a check can be wrong

---

## Slide 10: One frame of hints

**Second speaker** · about 37 seconds · starts at 6:44

![Slide 10, picture 1 of 1](pictures/10.webp)

**Each round, the chip puts out one frame of hints.**

👉 *from the film to the frame*

Here is one, simulated and enlarged. Every orange mark is a check that fired.

The chip makes about ninety thousand of these in a tenth of a second.

From those marks alone, the reader guesses what happened.

➡️ Small mistakes in that guess mostly don't matter. One kind does.

**If you get stuck:** one frame · orange = fired · 90,000 in a tenth of a second

---

## Slide 11: The silent mistake

**Second speaker** · about 60 seconds · starts at 7:21

![Slide 11, picture 1 of 2](pictures/11-1.webp)

**The one mistake that matters sets off no check.**

👉 *down the three black discs*

Three qubits really flipped, in one line.

👉 *the orange square*

But only the check at the end fires. For the two above it, two flips cancel out.

The reader looks for the shortest way to an edge. Up, that's three flips. Down, it's two.

**Click.**

![Slide 11, picture 2 of 2](pictures/11.webp)

👉 *the two blue rings*

So it corrects those two. But they were fine.

👉 *the dotted line, top to bottom*

Now the line crosses the whole grid, and no check fires. ↘

⏸ *2 seconds of silence*

But the stored value has changed. That's called a logical error.

➡️ Sometimes the reader could have guessed better. Here's a case.

**If somebody asks**

- **logical error:** The value stored in the whole grid is wrong, and no check shows it

**If you get stuck:** 3 real flips, 1 check · reader adds 2 · edge to edge: silence

---

## Slide 12: Fewer, but less likely

**Second speaker** · about 83 seconds · starts at 8:21

![Slide 12, picture 1 of 2](pictures/12-1.webp)

**The answer with fewer errors can be the less likely one.**

Three checks fired. What happened? ↗

👉 *left picture: the X, then the Z*

Matching looks for the fewest errors: an X for the half circle, a Z for the two squares.

👉 *left picture: the 10*

Take thirty runs where exactly these checks fire. By our own count, that's right in ten.

**Click.**

![Slide 12, picture 2 of 2](pictures/12.webp)

👉 *right picture: the Y*

But it could be a Y: a flip and a phase error at once. That explains the two on the left.

Matching counts it as two errors. But it's one event, and here as common as an X.

👉 *right picture: the upper Z, or the lower Z*

The third check needs one Z: this one, or that one.

👉 *right picture: the 19*

Two ways, and the same fix repairs both. So it's right in nineteen.

➡️ A rare pattern, but the usual reader can miss. What does a better one buy us? Alex.

**If somebody asks**

- **matching:** The usual reader. It looks for the likeliest errors, flips and phase errors separately. Here all are equally likely, so that means the fewest
- **same fix:** Correct the wrong one of the two Zs, and still no check fires and the stored value is right
- **10 + 19 = 29:** Both are rounded. In about one run in twenty, neither is right. It's an exact count, scaled to thirty

**If you get stuck:** matching: X and Z · right in 10 · Y with one Z or the other · right in 19

---

## Slide 13: One error in six

**Alex** · about 44 seconds · starts at 9:44

![Slide 13, picture 1 of 3](pictures/13-1.webp)

Thank you.

**A better reader removed one error in six.**

👉 *the grey bar*

Matching again: one hundred seventy-one.

**Click.**

![Slide 13, picture 2 of 3](pictures/13-2.webp)

👉 *the dashed gap*

The network: one hundred forty-three. That's twenty-eight fewer, on the same qubits.

**Click.**

![Slide 13, picture 3 of 3](pictures/13.webp)

👉 *the dashed bar*

You could also build a bigger grid. We estimate eighty-four errors, but with one hundred sixty-one qubits.

So a better reader gets you part of the way, with no new qubits.

➡️ There's just one problem: the clock.

**If you get stuck:** 171 · 143, same qubits · or 161 qubits

---

## Slide 14: The queue

**Alex** · about 64 seconds · starts at 10:28

![Slide 14, picture 1 of 3](pictures/14-1.webp)

**Could the network keep up?** ↗

👉 *along the frames*

The chip puts out a new frame every one point one microseconds.

**Click.**

![Slide 14, picture 2 of 3](pictures/14-2.webp)

👉 *the blue bar*

Google's network from 2024 needs twenty-four microseconds for one frame.

**Click.**

![Slide 14, picture 3 of 3](pictures/14.webp)

👉 *the 22*

In that time, twenty-two new frames come in.

So, no. The queue only grows. ↘

⏸ *2 seconds of silence*

To store a value, late is fine. To calculate, some steps must wait for the answer.

A simpler matching did keep pace, live, on Google's smaller chip.

*(only if there is time)* A newer network claims to keep up too. As far as we know, that isn't reviewed yet.

➡️ We can't build Google's network. But we can build a small one.

**If you get stuck:** chip: 1.1 · network: 24 · 22 waiting · some steps must wait

---

## Slide 15: Our own network

**Alex** · about 58 seconds · starts at 11:32

![Slide 15, picture 1 of 1](pictures/15.webp)

**We trained one ourselves.**

👉 *the grey line under the title*

It's simulated, so please don't compare it with Google's numbers.

👉 *141*

Plain matching fails in one hundred forty-one of ten thousand runs.

👉 *133*

Our network: one hundred thirty-three. It's small, three layers. The checks go in, and one answer comes out: did the stored value flip?

👉 *109*

Correlated matching: one hundred nine. It links the two kinds of check, with no training.

⏸ *one second of silence*

So we lost to a free download. ↘

But both matchings knew the exact noise. On a real chip, nobody does.

➡️ And that's not the only thing our runs don't show.

**If you get stuck:** don't compare with Google · 141 plain · 133 ours: three layers · 109 free

---

## Slide 16: What we can't show

**Alex** · about 33 seconds · starts at 12:30

![Slide 16, picture 1 of 1](pictures/16.webp)

**What our results don’t show.**

✋ *one, two, three on your fingers*

One: quantum algorithms don't get faster. A better reader only lets them run longer.

Two: only small grids, with simulated noise.

👉 *the blue box*

Three: real recordings. Google has made some public. All our runs in this talk are simulations.

➡️ So what do we want you to take home? ↗

**If you get stuck:** 1 no faster algorithms · 2 small, simulated · 3 real recordings

---

## Slide 17: The ordinary half

**Alex** · about 29 seconds · starts at 13:03

![Slide 17, picture 1 of 1](pictures/17.webp)

**Half of a quantum computer is an ordinary one, reading.**

👉 *the handwriting*

One answer per round, in time.

The network was accurate. The simpler matching was in time.

Both at once, on a real chip, is still being built. ↘

➡️ So we end on a question.

**If you get stuck:** one answer per round · accurate: the network · in time: matching

---

## Slide 18: The question

**Alex** · about 24 seconds · starts at 13:32

![Slide 18, picture 1 of 1](pictures/18.webp)

**Can a decoder that learns keep up with a real chip?** ↗

⏸ *2 seconds of silence*

We don't know yet. ↘

👉 *the address*

Every figure is in the article, at this address.

Thank you. We're happy to take your questions.

**If you get stuck:** can it keep up? · we don't know yet · thank you

---

[Rehearsal kit](README.md)
