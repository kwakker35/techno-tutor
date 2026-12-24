# Progress

Kofi updates this at the end of every session.

**Current lesson:** 04 Drum roles

| # | Lesson | Status | Date done | Notes |
| --- | --- | --- | --- | --- |
| 00 | Setup and workflow | Done | 2026-12-22 | Heard the offbeat by ear, but placing the hat against the kick was the hard part. Prefers 150 BPM (120 OK, 180 too fast). Prefers the 909, but retry the 808 on headphones. Found his own open hat with `.decay(.4)`. "Acid Tracks" went from "don't love it" to 4.5/5 on a better speaker; the synth hooked him. Unsure what's on its offbeats: recheck in Lesson 01 or 03. |
| 01 | Beats, bars and counting | Done | 2026-12-22 | Ear test 1.1 passed 3/3 (bars 3, 7, 4). Hard part: fencepost errors (called the 8-bar loop 7) and `mask` numbers, which he was guessing until he read the first number as "bars to wait". First put the challenge hat on the beat, then fixed it. Types `s`, `bank`, `mask` and `gain` from memory. Feels the hat as "lift"; the clap gap felt long at 128 and better at 150, where the hat felt rushed. Chose a closed hat with `.decay(0.2)`; found `oh` too bright and tinny on speakers, so retry it on headphones. "Acid Tracks": 16 bars took about 32 s, use this to open Lesson 02. Its offbeats are still unchecked (Lesson 03). |
| 02 | Tempo and BPM | Done | 2026-12-22 | Ear test 1.2 passed 3/3 (gut 120/135/150, real 128/135/150). Taps within 1 BPM. Hard part: the last step of the bars-to-BPM sum (said 130, corrected to 120 himself via beats per second). Understands why `setcpm` needs the `/4`. Tapped "Acid Tracks" 121, "Rave Kid" (Novah) 150, "Bounce With It" (HANÀ) 163 (gut 155). 120 = sway, 140 = "my zone", 160 = headbanging; 163 leaves him breathless. Prefers 150, but it felt fast late at night: retry when fresh. Noticed our loop lacks the bassline and bounce of "Rave Kid". "Rave Kid" journalled (5/5); on headphones, check his theory that its bounce comes from the kick, and count whether the intro is 16 bars. "Bounce With It" journalled (3.5/5, slightly too intense); its hat goes in and out on a schedule he has not counted yet. Uses very fast music (Slayer) as a mental "cleanser". |
| 03 | The grid | Done | 2026-12-23 | Ear test 1.3 passed (6 in a row, rounds 4 to 9). Hard part: the hat hidden under the kick, so C (eighths) sounded like B (offbeats). Fixed with a B-or-C drill (`ear/generated/03-b-or-c.js`), holding up to full kick volume, using his own cue: "the kick is more pure in B". Counting "one-e-and-a" at 100 BPM was too fast; start at 60 and build up. Reads grid positions well; once put the open hat on the "a" instead of the "and", and his ear had already called it a pickup. Hat on the "a" = "heartbeat". Favourite: closed hats with an open hat on the "and". Finds plain sixteenths at even volume "forced", with no pause (use this to open accents in Lesson 05). "Acid Tracks" hats: steady, quiet sixteenths by his ear, built as a very short open hat (`.decay(0.05)`, gain 0.1). Uses named layers (`kick:`). For Lesson 06: the record's kick is more muffled than the 909, so try other kits. |
| 04 | Drum roles | Not started | | |
| 05 | Groove | Not started | | |
| 06 | Challenge: "Acid Tracks" drums | Not started | | |

## Wins

Concrete, dated evidence of progress. Read this on frustrating days.

- 2026-12-22: Passed ear test 1.1 (which bar) 3/3 on the first session with it.
- 2026-12-22: Taps tempo to within 1 BPM.
- 2026-12-22: Found `.decay()` himself to make his own open hat.
- 2026-12-22: "Acid Tracks" went from "don't love it" to 4.5/5 by listening properly.
- 2026-12-23: Beat the hidden-hat problem (B against C) with a cue he invented: "the kick is more pure in B".
- 2026-12-23: Types `s`, `bank`, `mask` and `gain` from memory.

## Pitch drill

- Current `minGap`: 7 (not started yet; begins with lesson 04).

## Your piece

Versions in `my-work/piece/`. One new file per Make session; never overwrite.

- Not started. v1 (drums) comes at M1, the end of Phase 1.

## Session rhythm

- Warm-ups start with lesson 04. Last free-play session: none yet.

## Open checks

Things to recheck or finish, gathered from lessons and the taste journal. At the start of each session Kofi recommends one or two to clear first (see CLAUDE.md rule 13). Move an item to "Cleared" with the date and result. Items tied to a future lesson wait for it.

| Check | Came from | Needs | Feeds |
| --- | --- | --- | --- |
| Visuals: in VS Code only `.pianoroll()` works, in the Strudel panel; the `_` visuals and `slider()` cause errors (Chris, 2026-12-24). All work on strudel.cc. Still to do: run `listen/visuals-panel.js` in VS Code (drum grid, then plain `.scope()`), and agree the workflow | Chris's request, 2026-12-24 | Nothing | Workflow decision: VS Code, strudel.cc, or both |
| Retry the 808 kit | Lessons 00–01 | Headphones | Lesson 04 (drum roles), 06 (kit choice) |
| Retry the 909 open hat (too bright on speakers) | Lesson 01 | Headphones | Lesson 04 |
| Is the bounce in Novah's "Rave Kid" from the kick? | Lesson 02 journal | Headphones | Lesson 04 |
| Count the "Rave Kid" intro: 16 bars, with the hat build over the last 4? | Lesson 02 journal | Counting | Lessons 21–23 (arrangement) |
| Count when the hat goes in and out in HANÀ's "Bounce With It" | Lesson 02 journal | Counting | Lesson 21 (phrasing) |
| Retry 150 BPM when fresh (felt fast late at night) | Lesson 02 | Nothing | Taste: sets his tempo range |
| Count "one-e-and-a" from 60 BPM, building up | Lesson 03 | Nothing | Lessons 03 and 05 |
| Try kits closer to the muffled "Acid Tracks" kick | Lesson 03 | Headphones | Lesson 06 (wait for it) |
| How one sound changes character while it plays (Switch Angel) | Journal, 2026-12-23 | Phase 2 | Lessons 10–11 (wait) |
| Why G minor? (Switch Angel) | Journal, 2026-12-23 | Phase 3 | Lessons 16–17 (wait) |

### Cleared

| Check | Date | Result |
| --- | --- | --- |

## Gear

- Headphones: AKG K72 (wired, closed-back), arrived 2026-12-23. Bass check passed: 55 Hz clear and steady, rising in loudness through 110 and 220 Hz (normal for ears), no change when the cups are pressed. Bass-dependent exercises are fine on headphones; still flag them if he is on speakers.
- Headphone retries are tracked in Open checks above.
- Laptop may not have a headphone jack. Use the PC's rear jack, or a USB-C to 3.5mm adapter with a built-in DAC. No Bluetooth.

## DAW gate reviews

| Phase | Date | Boxes ticked | Decision |
| --- | --- | --- | --- |
