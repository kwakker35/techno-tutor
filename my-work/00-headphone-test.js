// HEADPHONE BASS CHECK
// Turn the volume DOWN before you press Ctrl+Enter, then bring it up slowly.
// Three plain tones, 2 seconds each, going round: 55 Hz, 110 Hz, 220 Hz.
// The first one is the low one that laptop speakers can't play.

setcpm(30)
$: note("<a1 a2 a3>").s("sine").gain(0.5)
