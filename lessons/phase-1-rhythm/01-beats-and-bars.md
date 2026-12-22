# 01: Beats, bars and counting

**Phase:** 1, Rhythm and time · **Time:** 45 minutes

## Goal

You can count along to any techno track and know which bar you're in.

## 1. Listen

```js
setcpm(128/4)
$: s("cr").bank("RolandTR909").gain(.5).mask("<1 0@7>")
$: s("bd*4").bank("RolandTR909")
```

Tap your foot to the kick. Say "1, 2, 3, 4" out loud, one number per kick. When the crash hits, you're back at the start.

## 2. Theory

Kofi: *"Every kick is a **beat**. Four beats make a **bar**. That's the frame everything else hangs on. In Strudel, one cycle is one bar, so `bd*4` means four kicks in one bar.*

*Bars come in groups. Techno thinks in blocks of 4, 8, 16 and 32 bars: something new arrives, or something drops out, at the start of a block. That's why DJs can mix two records together. They line up the blocks.*

*The crash in that snippet marks bar 1 of an 8-bar block. Count '1, 2, 3, 4', then '2, 2, 3, 4', then '3, 2, 3, 4'. The first number tells you which bar you're in."*

## 3. Walkthrough

1. Run the snippet. Count bars out loud with the "2, 2, 3, 4" trick until the crash comes back. It should come back after bar 8.
2. Add a clap on beats 2 and 4: `$: s("~ cp ~ cp").bank("RolandTR909")`. Count again. The clap lands on "2" and "4".
3. Change the crash mask to `"<1 0@3>"`. Now it marks a 4-bar block. Count it.
4. Put on "Acid Tracks". Tap along and count bars. Try to notice when something changes, and whether it's on a block boundary.

## 4. Ear test

`ear/phase-1/1.1-which-bar.js`: the clap comes in on a random bar. Which one?

## 5. Challenge

In `my-work/01-blocks.js`, build an 8-bar loop where the kick plays throughout, the hi-hat comes in at bar 3, and the clap comes in at bar 5. Use `mask` (see the cheat sheet).

## 6. Journal

Listen to any track you like. Count 16 bars from the first kick. What changed at bar 17?

## Done when

- [x] Ear test 1.1 passed 3 times in a row
- [x] `my-work/01-blocks.js` committed
- [x] Journal entry written
