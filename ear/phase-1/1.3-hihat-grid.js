// EAR TEST 1.3: Which hi-hat pattern is this?
//
// Listen to where the hi-hats sit against the kick.
//   A: on every beat (with the kick)
//   B: on the offbeats (between kicks)
//   C: eighths (on and between)
//   D: sixteenths (four per beat)
// Decide, THEN open Output > Strudel to check.

setcpm(130/4)

const options = {
  'A: on every beat': "hh*4",
  'B: offbeats': "[~ hh]*4",
  'C: eighths': "hh*8",
  'D: sixteenths': "hh*16",
}
const names = Object.keys(options)
const answer = names[Math.floor(Math.random() * names.length)]
logger('[strudel] Ear test 1.3 answer: ' + answer)

$: s("bd*4").bank("RolandTR909")
$: s(options[answer]).bank("RolandTR909").gain(.5)
