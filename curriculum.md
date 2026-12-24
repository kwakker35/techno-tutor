# Curriculum

Five phases over about 30 lessons. Lessons are standalone sessions of 30–60 minutes, so the course takes as long as it takes. At 2–3 sessions a week, expect roughly 4–6 months.

Each lesson follows the same shape: **listen → theory → walkthrough → ear test → challenge → journal**.

## Running alongside every lesson

- **Pitch drill (from lesson 04):** two minutes of "higher or lower?" at the end of each session, using `ear/pitch/higher-or-lower.js`. Pitch is the hardest skill for most non-musicians, and it improves through small, spaced practice, long before Phase 3 needs it.
- **Wins log:** every session adds at least one concrete win to the Wins section of `PROGRESS.md`. It's evidence for the days when the gap between what you want to make and what you can make feels big.

- **Visuals and sliders (from lesson 04):** Strudel can draw what you hear. Use them where they teach something, and never during ear tests.

| Visual | What it shows | Where it helps most |
| --- | --- | --- |
| `punchcard` | Each hit as a block on the grid | Phase 1: rhythm, the grid, groove |
| `pianoroll` | Notes by pitch over time | Phase 3: notes, scales, riffs, chords |
| `scope` | The waveform itself | Lesson 09: waveforms and timbre |
| `spectrum` | How much bass, mids and highs | Lessons 07b, 08: loudness, the frequency map |
| `slider()` | A knob in the code you drag while it plays | Lessons 10–12: filters, envelopes, effects. Phase 4: fades and builds |

  Prefix with `_` (for example `._punchcard()`) to draw it under that line instead of behind the code. Which visuals work in VS Code is being tested with `listen/visuals-test.js`. Any that don't work there get used on strudel.cc instead.

- **Warm-up (from lesson 04):** the first 5 minutes of each session. Build a short groove from memory, with no notes, using skills from any earlier lesson. Kofi picks a different focus each time, so earlier skills keep coming back. It comes out of the lesson time, not on top of it, and can be skipped on a short day.
- **Free play:** now and then, a session with no goal: just mess about with sound. Enjoyment is a learning outcome too.
- **Your piece:** the Make sessions build one piece that grows through the course, kept as versions in `my-work/piece/` (`v1-drums.js`, `v2-synth.js` and so on). Never overwrite a version. By the end you can play v1 and your latest side by side. Choose v1's tempo on purpose, since everything builds on it. Refactor freely in each new version. Commit and tag each one (`git tag piece-v1`), so the git history is the piece's changelog.

Each phase also has a short **mini-Make** session halfway through, and ends with a **Make** session (your own piece, no reference track, time-boxed to one or two sessions: when time's up, it's done) and an **end-of-phase review** (see the bottom of this file).

## Phase 0: Setup (1 session)

| # | Lesson | Outcome |
| --- | --- | --- |
| 00 | Setup and workflow | Repo cloned, Strudel working, first commit made |

## Phase 1: Rhythm and time (6 sessions)

You learn to hear and count beats, bars and tempo, and what each drum does.

| # | Lesson | Ear test |
| --- | --- | --- |
| 01 | Beats, bars and counting | Which bar does the clap come in on? |
| 02 | Tempo and BPM | Guess the BPM |
| 03 | The grid: quarters, eighths, sixteenths, offbeats | Which hi-hat pattern is this? |
| 04 | Drum roles | Which drum went missing? |
| 04m | Mini-Make: a 4-bar groove of your own, using lessons 01–04. One session. | — |
| 05 | Groove: swing, accents, randomness | Which half is swung? |
| 06 | Challenge: Phuture's "Acid Tracks" drums | — |
| 06b | Bonus: drums beyond techno. The kick and snare grooves of Queen's "Another One Bites the Dust" and "Radio Ga Ga", and Metallica's "Enter Sandman", by ear. Rock and funk backbeats against techno's four-to-the-floor. | — |
| M1 | Make: **your piece, v1.** An 8-bar drum loop of your own, using only Phase 1 tools (drums, grid, groove). No reference track. Save as `my-work/piece/v1-drums.js`. | — |

## Phase 2: Sound (7 sessions, headphones needed)

What sound is, and how synths and filters shape it.

| # | Lesson |
| --- | --- |
| 07 | What sound is: vibration, frequency, pitch |
| 07b | Loudness and your ears: gain, clipping, and listening at safe levels on headphones |
| 08 | The frequency map: sub, bass, mids, highs, and where each instrument lives |
| 09 | Waveforms and timbre: sine, saw, square, triangle |
| 10 | Filters and resonance |
| 10m | Mini-Make: a short synth sketch with a filter you move by hand (a slider, if it works where you are) |
| 11 | Envelopes: attack, decay, sustain, release, and filter envelopes |
| 12 | Effects: reverb, delay, distortion, sidechain |
| 13 | Challenge: the "Acid Tracks" 303 line |
| M2 | Make: **your piece, v2.** Add one synth line to v1, shaped yourself with filter and envelope. Save as `v2-synth.js` |

## Phase 3: Notes and keys (7 sessions)

Enough pitch theory to write basslines and riffs that don't clash.

| # | Lesson |
| --- | --- |
| 14 | Notes, octaves and semitones |
| 15 | Up or down? Pitch ear training |
| 16 | Scales: minor and Phrygian, and why techno sounds dark |
| 17 | Keys and clashing (and why a sample can sound sour against your bass) |
| 17m | Mini-Make: a 2-bar melody of your own, in a key you choose |
| 18 | Intervals and riffs |
| 19 | Chords: triads, stacking notes, simple progressions |
| 20 | Challenge: Jeff Mills' "The Bells" riff |
| 20b | Bonus: basslines and riffs by ear. Queen's "Another One Bites the Dust" bassline, the synth and chords of "Radio Ga Ga" and "It's a Kind of Magic", and the "Enter Sandman" riff. |
| M3 | Make: **your piece, v3.** Add your own bassline or riff to v2, in a key you choose. Save as `v3-bass.js` |

## Phase 4: Arrangement (6 sessions)

Turning a loop into a track.

| # | Lesson |
| --- | --- |
| 21 | Phrasing: 8, 16 and 32-bar blocks |
| 22 | Energy: tension and release |
| 23 | Builds, breaks and drops |
| 23m | Mini-Make: a 16-bar build and drop, from any loop of yours |
| 24 | Transitions and automation: sweeps, `mask`, `arrange` |
| 25 | Track mapping: chart a reference track bar by bar (optionally a Queen song too, to compare verse–chorus song structure with techno's 16-bar blocks) |
| 26 | Challenge: rebuild a full track structure |
| M4 | Make: **your piece, v4.** Arrange v3 into 2–3 minutes with a build, a break and a drop. Save as `v4-arranged.js`. Then play v1 and v4 back to back |

## Phase 5: Style studies (6 sessions)

What defines each style you like, and finding your own sound.

| # | Lesson |
| --- | --- |
| 27 | Acid (Phuture, Hardfloor, Josh Wink, Charlotte de Witte) |
| 28 | Hard techno (e.g. Novah) |
| 29 | Hard bounce (e.g. HANÀ, two girls one mom) |
| 29m | Mini-Make: a loop in whichever style you've enjoyed most so far |
| 30 | Psytrance: rolling basslines, 140–150 BPM grooves, FX, and how psy elements turn up in hard techno |
| 31 | Finding your sound: taste journal review |
| 32 | Capstone: your own track, start to finish |

## End-of-phase review

At the end of every phase, before starting the next:

1. **Taste review:** reread the taste journal since the last review. What has changed about what you like (tempo, kicks, builds, sounds)? Write a short "My sound so far" paragraph at the top of `taste-journal.md`.
2. **Wins review:** read the Wins section of `PROGRESS.md`. Compare your Make piece with the previous phase's.
3. **DAW gate:** go through the checklist below together.
4. **Share a loop (optional, and only if you want to):** play your Make piece to someone, or post it. Your goal is music for yourself, so skip this freely.

## The DAW gate

Moving from Strudel to a DAW (such as Ableton Live or FL Studio) is a joint decision, reviewed at the end of every phase. Expect it to come up seriously around the capstone: arranging 5–6 minutes with vocal edits pushes Strudel hard. Move when **three or more** of these are true:

- [ ] You want sounds you can't build in Strudel (designed bass, big leads, layered kicks).
- [ ] You want to control mixing precisely: EQ, compression, levels you can see.
- [ ] You want to finish and export tracks to share or play out.
- [ ] You need to stretch samples in time without changing their pitch.
- [ ] Arranging in code has become slower than arranging on a timeline.
- [ ] You can already hear what's wrong in a mix, and you need tools to fix it.

Strudel stays useful after the move, for sketching ideas and live jamming.
