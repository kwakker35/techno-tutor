# Strudel cheat sheet

Checked against the Strudel docs in December 2026. Kofi checks anything new against https://strudel.cc/learn/.

## Keys

| Key | Action |
| --- | --- |
| Ctrl+Enter | Play, or update while playing |
| Ctrl+Shift+Enter | Play the selection (VS Code) |
| Ctrl+. | Stop |

## Mini-notation (inside the quotes)

| Symbol | Meaning | Example |
| --- | --- | --- |
| space | Equal steps across the bar | `s("bd sd bd sd")` |
| `*` | Repeat faster | `s("hh*8")` |
| `~` | Rest | `s("~ cp ~ cp")` |
| `[ ]` | Squeeze steps into one | `s("bd [bd bd]")` |
| `< >` | A different item each bar | `note("<a1 c2>")` |
| `,` | Layers at once | `s("bd*4, hh*8")` |
| `!` | Repeat without squeezing | `note("a1!3 c2")` |
| `@` | Make a step longer | `note("a1@3 c2")` |
| `(3,8)` | Euclidean: 3 hits spread over 8 steps | `s("bd(3,8)")` |
| `?` | Random dropout | `s("hh*16?")` |

## Structure

| Code | Meaning |
| --- | --- |
| `setcpm(140/4)` | 140 BPM in 4/4 |
| `$:` / `_$:` | A layer / a muted layer |
| `.mask("<0@8 1@24>")` | Off for 8 bars, on for 24 |
| `arrange([8, a], [16, b])` | Play pattern a for 8 bars, then b for 16 |
| `stack(a, b)` | Play patterns together |

## Drums

`s("bd")` kick · `cp` clap · `sd` snare · `hh` closed hat · `oh` open hat · `rd` ride · `cr` crash

Kits: `.bank("RolandTR909")`, `.bank("RolandTR808")`, `.bank("tr707")`

## Groove

| Code | Meaning |
| --- | --- |
| `.gain("[.3 .2 .6 .2]*4")` | Accents |
| `.swingBy(1/3, 8)` | Swing the sixteenths |
| `.degradeBy(.1)` | Randomly drop 10% of hits |

## Synths and sound (Phase 2 onwards)

| Code | Meaning |
| --- | --- |
| `note("a1").s("sawtooth")` | Synth note (`sine`, `square`, `triangle`) |
| `.lpf(800).lpq(15)` | Low-pass filter and resonance |
| `.lpenv(3).lpa(.01).lpd(.15)` | Filter envelope |
| `.room(.3)` / `.delay(.25)` | Reverb / echo |
| `.shape(.4)` / `.distort(2)` | Saturation / distortion |
| `.orbit(2)` + `.duckorbit(2)` | Sidechain pump |
| `sine.range(300,2000).slow(8)` | Slow automatic sweep |

## Samples

- Import a folder via sounds → import-sounds. **The folder name becomes the sound name.** Use letters only.
- Several files in one folder: pick with `.n(0)`, `.n(1)` and so on (alphabetical order, from 0).
- `.loopAt(8)` fits a sample to 8 bars. `.chop(64)` cuts it into 64 pieces. `.slice(8, "0 2 4")` plays chosen pieces.
