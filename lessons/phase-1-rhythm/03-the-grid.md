# 03: The grid: quarters, eighths, sixteenths, offbeats

**Phase:** 1, Rhythm and time · **Time:** 45 minutes

## Goal

You can hear where a sound sits on the beat and write it in mini-notation.

## 1. Listen

Run each line on its own, alongside a kick (`$: s("bd*4").bank("RolandTR909")`):

```js
$: s("hh*4").bank("RolandTR909").gain(.5)      // with the kick
$: s("[~ hh]*4").bank("RolandTR909").gain(.5)  // between kicks
$: s("hh*8").bank("RolandTR909").gain(.5)      // both
$: s("hh*16").bank("RolandTR909").gain(.5)     // four per beat
```

## 2. Theory

Kofi: *"Think of each bar as a grid. Split it into 4 and you have **quarter notes**, the beats themselves. Split it into 8 and you get **eighths**. Every second eighth falls exactly between two kicks, and that spot is the **offbeat**. Split it into 16 and you get **sixteenths**.*

*Count sixteenths as 'one-e-and-a, two-e-and-a'. The 'and' is the offbeat. Most of techno's groove lives on the 'and'.*

*Mini-notation is just a way of writing positions on that grid: `[~ hh]*4` means 'nothing, then a hat', four times."*

## 3. Walkthrough

1. Count "one-e-and-a" along with `hh*16`.
2. Write a pattern with hats only on the "a" of each beat: `s("[~ ~ ~ hh]*4")`.
3. Try an open hat on the offbeat with closed hats around it: `s("[hh oh hh hh]*4")`.
4. Listen to "Acid Tracks" again. Where are its hi-hats on the grid?

## 4. Ear test

`ear/phase-1/1.3-hihat-grid.js`: which of four hi-hat patterns is playing?

## 5. Challenge

In `my-work/03-grid.js`, copy the hi-hat pattern from "Acid Tracks" by ear. Close enough is fine. Write in a comment where you think each hat sits.

## 6. Journal

For one track, note what's on the offbeats: hat, bass, clap or nothing?

## Done when

- [ ] Ear test 1.3 passed 3 times in a row
- [ ] `my-work/03-grid.js` committed
- [ ] Journal entry written
