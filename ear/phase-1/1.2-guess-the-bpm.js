// EAR TEST 1.2: Guess the BPM
//
// Tap along to the kick (search "tap BPM" for a tapper, or count kicks
// for 15 seconds and multiply by 4).
// Choices: 120, 128, 135, 140, 150, 160.
// Decide, THEN open Output > Strudel to check.

const choices = [120, 128, 135, 140, 150, 160]
const bpm = choices[Math.floor(Math.random() * choices.length)]
logger('[strudel] Ear test 1.2 answer: ' + bpm + ' BPM')

setcpm(bpm/4)

$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(.4)
$: s("~ cp ~ cp").bank("RolandTR909").gain(.7)
