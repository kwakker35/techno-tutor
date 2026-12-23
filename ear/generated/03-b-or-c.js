// EAR DRILL, LESSON 03: B or C?
//
//   B: offbeats only (nothing on the kick)
//   C: eighths (a hat on the kick AND one between)
//
// Hide the Output panel, press Ctrl+Enter, look away, and decide.
// THEN open Output > Strudel to check. Ctrl+Enter again for a new question.
//
// Start with the kick quiet. After 4 right in a row, turn it up:
//   0.25 (easy), then 0.5, then 0.8 (the same as test 1.3)

const kickLevel = 1

setcpm(130 / 4)

const options = {
  B: "[~ hh]*4",
  C: "hh*8",
}
const names = Object.keys(options)
const answer = names[Math
  .floor(Math.random() * names.length)]
// Keep the single quotes: Strudel reads "double" quotes as a pattern
// prettier-ignore
logger('[strudel] B or C answer: ' + answer)

// A quiet, short crash marks bar 1, then stays out of the way
$: s("cr")
  .bank("RolandTR909")
  .gain(0.2)
  .decay(0.3)
  .mask("<1 0@15>")
$: s("bd*4").bank("RolandTR909").gain(kickLevel)
$: s(options[answer])
  .bank("RolandTR909")
  .gain(0.5)
