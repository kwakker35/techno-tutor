// PITCH DRILL: higher or lower?
//
// Two notes play, one after the other, in every bar.
// Is the second note HIGHER or LOWER than the first?
// Decide, THEN open Output > Strudel to check.
// Ctrl+Enter makes a new pair.
//
// Two minutes at the end of each session. Start with big jumps.
// After 5 right in a row, make minGap smaller:
//   7 (easy), then 5, then 3, then 2, then 1 (one semitone: hard)

const minGap = 7

setcpm(100 / 4)

const first = 48 + Math.floor(Math.random() * 12) // somewhere around C3
const gap = minGap + Math.floor(Math.random() * 3) // minGap to minGap + 2 semitones
const up = Math.random() < 0.5
const second = up ? first + gap : first - gap
// Keep the single quotes: Strudel reads "double" quotes as a pattern
// prettier-ignore
logger('[strudel] Pitch drill answer: ' + (up ? 'HIGHER' : 'LOWER') + ' (' + gap + ' semitones)')

$: note(mini(first + ' ~ ' + second + ' ~'))
  .s('triangle')
  .release(0.3)
  .gain(0.6)
