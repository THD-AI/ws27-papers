# Rehearsal kit for the talk

For the two speakers of [The other half of a quantum computer](https://thd-ai.github.io/ws27-papers/other-half/talk/), Saturday 9 January 2027. The slot is 15 minutes, then 5 minutes of questions. The talk is planned at 13:56: Alex has slides 1 to 4 and 13 to 18 (7:04), the second speaker has **slides 5 to 12 (6:52)**.

| Open | What it is |
|---|---|
| **[The teleprompter](https://thd-ai.github.io/ws27-papers/other-half/talk/teleprompter/)** | the script with a clock, on a phone or a laptop. One tap is one click of the slides |
| [The slides](https://thd-ai.github.io/ws27-papers/other-half/talk/) | as we show them. Arrow keys or a tap |
| [The script](script.md) | the same words to read here, with the pictures |
| [The study book](study-book.md) | slides 5 to 12 in plain words, then the course in ten short chapters |
| [The questions](questions.md) | 18 about the talk and 14 about the course, with short answers |
| [A small check](#a-small-check) | two seconds of Python on the one result we haven't explained yet |
| [The article](https://thd-ai.github.io/ws27-papers/other-half/) | where the numbers come from |

## How to rehearse

1. **The whole talk alone, once.** In the teleprompter: "1. The whole talk". Stand up, read both halves aloud, and record it on the phone. Then you know the sentence before yours and the one after.
2. **Your own half, twice.** The last screen shows the time for every slide.
3. **Every line that doesn't sound like you:** say it your way and tell the other speaker.
4. **Ten questions a day.** Answer aloud first, then open the answer.

On a laptop, **S** in the teleprompter opens the slides in a second window, and one tap moves both.

## A small check

Our [backup slide 4](pictures/backup-4.webp) says that correlated matching gets six single errors wrong, and that the cause is not traced. Some errors fire both kinds of check, and they have to be split before matching can read them. [six-errors.py](six-errors.py) does that in two ways: with the simulator's default split, and split by kind of check.

Download it ("Download raw file") and open a terminal in its folder:

```text
pip install stim==1.16.0 pymatching==2.4.0 numpy
python six-errors.py
```

On a Mac it is `python3 -m pip` and `python3`. On Alex's laptop it prints:

```text
memory z, default split: 219 single errors, plain wrong 0, correlated wrong 6
memory z, split by kind: 219 single errors, plain wrong 0, correlated wrong 0
memory x, default split: 221 single errors, plain wrong 0, correlated wrong 4
memory x, split by kind: 221 single errors, plain wrong 0, correlated wrong 0
```

"Memory z" and "memory x" are the two kinds of stored value; the slide shows the first line. With the split by kind of check, all six errors are gone. So the default split is the likely cause. The slide will say so once both of us have run it.

## How this folder is made

The script, the questions and the study book come from one source, and this folder and the teleprompter are written from it. So a change starts there and not in these files. An AI assistant drafted the texts from our article and slides; both speakers check them and change them until they are their own.
