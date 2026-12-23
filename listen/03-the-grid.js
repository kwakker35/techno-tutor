// LESSON 03, LISTEN: the grid
// Ctrl+Enter plays, Ctrl+. stops. Start from stopped, then look away from the
// screen. The kick never changes. The hi-hat changes every 4 bars, and a crash
// marks each change. There are four versions, then it goes round again.

setcpm(130 / 4)
$: s("cr")
  .bank("RolandTR909")
  .gain(0.4)
  .mask("<1 0@3>")
$: s("bd*4").bank("RolandTR909").mask("<1 0@3>")
$: s("<[hh*4]!4 [[~ hh]*4]!4 [hh*8]!4 [hh*16]!4>")
  .bank("RolandTR909")
  .gain(0.5)
