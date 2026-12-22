# 00: Setup and workflow

**Phase:** 0, Setup · **Time:** 30 minutes

## Goal

Your tools are working, and you know the loop: write, listen, commit.

## 1. Listen

Open [strudel.cc](https://strudel.cc), paste this in and press **Ctrl+Enter**. **Ctrl+.** stops it.

```js
setcpm(130/4)
$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(.5)
```

That's techno at its most basic: a kick on every beat, a hi-hat between them. Everything else in this course is built on top of it.

## 2. Theory

Kofi: *"Before we start, one thing about the job. Producers don't learn by reading. They learn by listening to something a hundred times until they hear what's really there. Code is just how you write down what you heard. So in my lessons, your ears come first."*

## 3. Walkthrough

1. Clone this repo and open it in Claude Code.
2. Copy the snippet above into `my-work/00-first-loop.js`.
3. Change `130` to `150`. Paste it into Strudel and listen. Faster, more urgent.
4. Commit: `git commit -am "lesson-00: first loop"`.
5. Run `/lesson` in Claude Code. From now on, that's how every session starts.

## 4. Ear test

None yet. Lesson 01 starts the ear training.

## 5. Challenge

Make the loop feel different by changing **one** thing at a time: the tempo, `RolandTR909` to `RolandTR808`, or `hh` to `oh` (open hat). Save the version you like best.

## 6. Journal

Fill in your first entry in `taste-journal.md` for Phuture's "Acid Tracks". Count how many different sounds you can hear.

## Done when

- [ ] Strudel plays the snippet
- [ ] `my-work/00-first-loop.js` committed
- [ ] First journal entry written
