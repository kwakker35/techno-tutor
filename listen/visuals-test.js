// VISUALS TEST: which Strudel visuals work in VS Code?
//
// Press Ctrl+Enter, then look for each of these. Note which ones appear:
//   1. A piano roll, behind the code or in the Strudel panel (chords line)
//   2. A punchcard (blocks for each hit) under the drums line
//   3. An oscilloscope (a wavy line) under the bass line
//   4. A spectrum analyser under the clap line
//   5. A slider in place of the number in
//  .lpf(): drag it. Does the bass change?
//
// Then open this same code on strudel.cc and compare.

setcpm(130 / 4)

drums: s("bd*4, [~ hh]*4").bank("RolandTR909")
//._punchcard()

bass: note("a1 a1 a2 a1 c2 a1 g1 a2")
  .s("sawtooth")
  //.lpf(slider(800, 200, 3000, 1))
  .lpq(10)
  .gain(0.6)
//._scope()

clap: s("~ cp ~ cp").bank("RolandTR909")
//._spectrum()

chords: note("<[a3,c4,e4] [f3,a3,c4]>")
  .s("triangle")
  .gain(0.3)
  .pianoroll()
