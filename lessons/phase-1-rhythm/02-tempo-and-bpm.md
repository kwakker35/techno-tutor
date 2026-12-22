# 02: Tempo and BPM

**Phase:** 1, Rhythm and time · **Time:** 40 minutes

## Goal

You can find the tempo of a track and feel what different tempos do to energy.

## 1. Listen

```js
setcpm(120/4)
$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(.5)
```

Run it at 120. Then change it to 140, then 160, and run it each time. Notice how your body reacts.

## 2. Theory

Kofi: *"**BPM** is beats per minute: kicks per minute, in techno. Strudel counts in bars, so `setcpm(140/4)` means 140 beats divided by 4 beats per bar.*

*Rough tempo ranges (they overlap, and producers break them on purpose):*

| Style | Typical BPM |
| --- | --- |
| House | 120–128 |
| Classic and acid techno | 125–140 |
| Hard techno | 145–165 |
| Hard bounce, hard trance | 150–165 |

*Tempo is the first thing a style tells you. Get it wrong and nothing else will sound right."*

## 3. Walkthrough

1. Search "tap BPM", tap along to the snippet at 120, and check you get about 120.
2. Tap along to "Acid Tracks". Write the number down.
3. Tap along to a HANÀ or Novah track. Compare.
4. Put each tempo into the snippet and listen to how close the groove feels to the real track.

## 4. Ear test

`ear/phase-1/1.2-guess-the-bpm.js`: guess the tempo from six choices.

## 5. Challenge

In `my-work/02-tempo.js`, build one loop and save three versions in comments: the tempo of "Acid Tracks", of a hard techno track, and of a hard bounce track. Note which you prefer.

## 6. Journal

Add the tempo you tapped to each entry in your journal.

## Done when

- [ ] Ear test 1.2 passed 3 times in a row (within one choice)
- [ ] `my-work/02-tempo.js` committed
- [ ] Tempos added to journal entries
