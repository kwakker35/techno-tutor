# 04: Drum roles

**Phase:** 1, Rhythm and time · **Time:** 45 minutes

## Goal

You can name each drum in a techno groove and say what job it does.

## 1. Listen

```js
setcpm(130/4)
$: s("bd*4").bank("RolandTR909")
$: s("~ cp ~ cp").bank("RolandTR909")
$: s("hh*16").bank("RolandTR909").gain(.3)
$: s("[~ oh]*4").bank("RolandTR909").gain(.4)
$: s("rd*4").bank("RolandTR909").gain(.3)
```

Mute one line at a time (put `_` in front of `$:`) and notice what's lost.

## 2. Theory

Kofi: *"Every drum has a job, like every service in a system:*

| Drum | Strudel name | Job |
| --- | --- | --- |
| Kick | `bd` | The heartbeat and the floor. Sets the tempo and carries the weight. |
| Clap or snare | `cp`, `sd` | Marks beats 2 and 4. Gives the bar a backbone. |
| Closed hi-hat | `hh` | Fills the grid. Sets how busy the track feels. |
| Open hi-hat | `oh` | Lifts the offbeats. Gives the bounce. |
| Ride | `rd` | A shimmering wash over the top that adds energy without weight. |
| Crash | `cr` | Punctuation. Marks the start of a new block. |

*Take the open hat away and the groove sinks. Take the ride away and it loses its shine. Learn what each one does, because when your tracks sound wrong, it's usually one of these doing the wrong job."*

## 3. Walkthrough

1. Mute everything except the kick, then add the drums back one at a time.
2. Swap the 909 for the 808 (`RolandTR808`) and the 707 (`tr707`). Which kit suits which style?
3. Listen to a Novah track. Which drums can you pick out?

## 4. Ear test

`ear/phase-1/1.4-missing-drum.js`: one drum disappears after bar 4. Which one?

## 5. Challenge

In `my-work/04-roles.js`, build a groove with all six roles, where the crash marks every 8 bars.

## 6. Journal

For one track, list the drums you can hear and what you think each one is doing.

## Done when

- [ ] Ear test 1.4 passed 3 times in a row
- [ ] `my-work/04-roles.js` committed
- [ ] Journal entry written
