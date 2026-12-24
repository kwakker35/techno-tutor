// VISUALS IN THE STRUDEL PANEL (VS Code)
//
// The panel holds one picture at a time, so only one line gets a visual.
// Drag the Strudel panel bigger first.
//
// Test 1: Ctrl+Enter as it is. You should see a drum grid, one bar wide:
//   kick on the bottom row, clap in the middle, hat on top.
//
// Test 2: comment out the .pianoroll line, uncomment .scope() and play again.
//   Do you get a wavy line, nothing, or an error?

setcpm(130 / 4)

drums: s("bd*4, ~ cp ~ cp, [~ hh]*4").bank("RolandTR909")
  .pianoroll({ cycles: 1 })
  //.scope()
