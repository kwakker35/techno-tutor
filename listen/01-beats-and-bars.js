// LESSON 01, LISTEN: beats and bars
// Ctrl+Enter plays, Ctrl+. stops. Start from stopped, then look away from the
// screen and count "1, 2, 3, 4" out loud, one number per kick.

setcpm(128/4)
$: s("cr").bank("RolandTR909").gain(.5).mask("<1 0@7>")
$: s("bd*4").bank("RolandTR909")
