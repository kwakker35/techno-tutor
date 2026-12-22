// EAR TEST 1.5: Which half is swung?
//
// Bars 1 to 4 (starting at the crash) are A. Bars 5 to 8 are B.
// One half has straight sixteenth hi-hats; the other has swing
// (every second hat arrives slightly late, so it "limps" or shuffles).
// Decide, THEN open Output > Strudel to check.

setcpm(125/4)

const swungFirst = Math.random() < 0.5
logger('[strudel] Ear test 1.5 answer: ' + (swungFirst ? 'A' : 'B') + ' is swung')

const straight = s("hh*16").bank("RolandTR909").gain(.5)
const swung = straight.swingBy(1/3, 8)

$: s("cr").bank("RolandTR909").gain(.5).mask("<1 0@7>")
$: s("bd*4").bank("RolandTR909")
$: (swungFirst ? swung : straight).mask("<1@4 0@4>")
$: (swungFirst ? straight : swung).mask("<0@4 1@4>")
