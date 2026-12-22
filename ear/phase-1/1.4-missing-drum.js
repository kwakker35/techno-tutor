// EAR TEST 1.4: Which drum went missing?
//
// Bars 1 to 4 (starting at the crash): the full groove.
// Bars 5 to 8: the same groove with ONE element removed.
// Elements: kick, clap, closed hat, open hat, ride.
// Decide, THEN open Output > Strudel to check.

setcpm(130/4)

const layers = {
  'kick': s("bd*4"),
  'clap': s("~ cp ~ cp"),
  'closed hat': s("hh*16").gain(.3),
  'open hat': s("[~ oh]*4").gain(.4),
  'ride': s("rd*4").gain(.3),
}
const names = Object.keys(layers)
const missing = names[Math.floor(Math.random() * names.length)]
logger('[strudel] Ear test 1.4 answer: the ' + missing + ' was removed')

$: s("cr").bank("RolandTR909").gain(.5).mask("<1 0@7>")
$: stack(...names.map(n => layers[n]))
  .bank("RolandTR909").mask("<1@4 0@4>")
$: stack(...names.filter(n => n !== missing).map(n => layers[n]))
  .bank("RolandTR909").mask("<0@4 1@4>")
