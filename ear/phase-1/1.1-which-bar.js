// EAR TEST 1.1: Which bar does the clap come in on?
//
// The crash marks bar 1 of an 8-bar loop.
// Count: "1 2 3 4" is one bar. Count bars on your fingers from the crash.
// Decide your answer, THEN open Output > Strudel to check.
// Every Ctrl+Enter makes a new question.

setcpm(128/4)

const enter = 2 + Math.floor(Math.random() * 6)   // clap enters on bar 2 to 7
logger('[strudel] Ear test 1.1 answer: the clap enters on bar ' + enter)

$: s("cr").bank("RolandTR909").gain(.5).mask("<1 0@7>")
$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(.4)
$: s("~ cp ~ cp").bank("RolandTR909")
  .mask(mini('<0@' + (enter - 1) + ' 1@' + (9 - enter) + '>'))
