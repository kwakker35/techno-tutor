# Capstone idea: "Squirrel"

Parked idea for lesson 32 (capstone). Not to be built until Phase 4 is done.

## Concept

In Chris's family, "squirrel" is shorthand for suddenly getting distracted. The track mimics a squirrel's personality: jittery, darting, stop-start. It literally gets distracted: it settles into a groove, cuts away on a "squirrel!" vocal, then snaps back.

- The vocal sample is **Chris's own voice**. No samples from the film, and no imitation of its character.
- Spoken word somewhere, content to be decided. It fits best in the breakdown.

## Shape (draft)

1. **Hard intro** at about 155 BPM: the call-and-response idea from Chris's voice memo, over a driving kick.
2. **"Squirrel!" moment:** the sample cuts the energy dead and acts as the transition.
3. **Ethereal or symphonic breakdown:** no kick. E minor choir pads and strings, plus spoken word.
4. **Back to focus:** the hard groove returns, possibly with an echo of the ethereal chords.

## Voice memo analysis (2026-12-22, 9 s memo, intro only)

- Two phrases (1.1–2.8 s and 4.3–5.7 s), each followed by a short accent (about 3.3 s and 6.4 s): call and response.
- Pitch sits around E2, drifting to D# and F: a drone, so E is the home note and E minor is the key to try.
- The phrases repeat about every 3.1 s, which fits 2 bars at about 155 BPM (loose estimate).
- The memo file stays out of git.

## Spoken word: squirrel facts, professorial tone

Each "squirrel!" interruption is followed by one short fact, read in a dry, professorial voice, so the distraction becomes literal. Lines are about 2 bars long (around 3 seconds at 155 BPM). Draft lines, each checked against a source on 2026-12-22:

| Draft line | Fact | Source |
| --- | --- | --- |
| "The grey squirrel, it transpires, is a practised liar." | Grey squirrels dig fake caches, in roughly 13–14% of caching events, more often when other squirrels are watching | [Farmers' Almanac, on a 2008 *Animal Behaviour* study](https://www.farmersalmanac.com/why-squirrels-pretend-to-bury-nuts) |
| "Three thousand nuts. It will not find them all." | One squirrel can bury up to 3,000 nuts a season; forgotten ones help forests regrow | [Scientific American](https://www.scientificamerican.com/article/do-squirrels-remember-where-they-buried-their-nuts) |
| "Observe: the ankle turns one hundred and eighty degrees." | Tree squirrels rotate their hind ankles 180° to run down trunks head-first | [Oxford University Press blog](https://blog.oup.com/2018/01/animalotm-ten-things-about-squirrels/) |
| "Its incisors never stop growing. Hence: the chewing." | Rodents' front teeth grow continuously, so they must gnaw | [Reconnect With Nature](https://www.reconnectwithnature.org/headlines/news/five-fun-facts-you-need-to-know-about-squirrels) |
| "From the Greek. Skia: shadow. Oura: tail." | "Squirrel" comes from Greek *skiouros*, shadow plus tail | [Merriam-Webster](https://merriam-webster.com/wordplay/the-history-of-squirrel) |

Recording: Chris's own voice, dry (no reverb), close to the mic, in a quiet room. Record several takes of each line.

## Jitteriness: musical devices to explore (Phase 4 onwards)

| Squirrel trait | Musical device | Strudel to check |
| --- | --- | --- |
| Twitchy, can't sit still | Sudden ratchets and rolls on hats | `ply`, `fast`, `rarely` |
| Darting side to side | Sounds jumping across the stereo field | `pan` with a random signal |
| Freezing mid-move | Short drop-outs of everything, then straight back | `mask` with gaps |
| Unpredictable | Small random variations | `degradeBy`, `sometimes` |
| Chattering | Chopped, stuttered vocal | `chop`, `slice`, `ply` on the sample |
| Calm in the breakdown | No jitter: long, still pads | `attack`, `release`, `room` |
