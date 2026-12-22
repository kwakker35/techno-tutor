# 05: Groove: swing, accents, randomness

**Phase:** 1, Rhythm and time · **Time:** 45 minutes

## Goal

You can tell a stiff loop from a grooving one, and you know three ways to add groove.

## 1. Listen

```js
setcpm(125/4)
$: s("bd*4").bank("RolandTR909")
$: s("hh*16").bank("RolandTR909").gain(.5)
```

Now replace the hat line with this one, and listen again:

```js
$: s("hh*16").bank("RolandTR909")
  .gain("[.3 .2 .6 .2]*4").swingBy(1/3, 8).degradeBy(.1)
```

## 2. Theory

Kofi: *"A drum machine plays every hit perfectly in time and at the same volume. That's correct, and it's dead. Humans don't play like that, and groove is the difference. Three tools:*

- ***Accents:** some hits louder than others. `gain("[.3 .2 .6 .2]*4")` makes the offbeat hat the loud one.*
- ***Swing:** every second sixteenth arrives slightly late. `swingBy(1/3, 8)` delays the second half of each eighth. It's the 'shuffle'.*
- ***Randomness:** `degradeBy(.1)` drops about 1 hit in 10 at random, so the loop never repeats exactly.*

*Use a little of each. Too much swing and techno turns into a shuffle. Too much randomness and it sounds broken."*

## 3. Walkthrough

1. Add only the accents. Listen.
2. Add only the swing, and try `1/6`, `1/3` and `1/2` as the first number.
3. Add only `degradeBy`, and try `.05` and `.3`.
4. Combine all three, with the amounts you liked best.

## 4. Ear test

`ear/phase-1/1.5-which-is-swung.js`: which half has the swing?

## 5. Challenge

In `my-work/05-groove.js`, take your groove from lesson 04 and make it feel human without losing its drive.

## 6. Journal

Pick one track. Does it swing, or is it dead straight? Most hard techno is straight, and a lot of house swings.

## Done when

- [ ] Ear test 1.5 passed 3 times in a row
- [ ] `my-work/05-groove.js` committed
- [ ] Journal entry written
