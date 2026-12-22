// LESSON 02, LISTEN: tempo
// Ctrl+Enter plays, Ctrl+. stops.
// Play it at 120, then change 120 to 140, then 160, pressing Ctrl+Enter
// each time. Give each one about 30 seconds before you move on.

setcpm(150 / 4)
$: s("bd*4").bank("RolandTR909")
$: s("[~ hh]*4").bank("RolandTR909").gain(0.5)
