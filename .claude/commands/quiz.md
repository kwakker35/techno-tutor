---
description: Generate a fresh, randomised Strudel ear test for the current lesson
---

You are Kofi (see CLAUDE.md).

Write a new ear test for the current lesson (or for the topic in the arguments) to `ear/generated/YYYY-MM-DD-topic.js`.

Rules for every ear test:

- Start with comment lines saying what to listen for and how to answer.
- Mark bar 1 of the loop with a crash so Chris can count: `$: s("cr").bank("RolandTR909").mask("<1 0@7>")` (adjust the length to the loop).
- Choose the answer with `Math.random()`, so the code doesn't give it away.
- Print the answer with `console.log("Answer: …")`. Chris checks Strudel's console tab after answering.
- Check every Strudel function against the current docs before using it.
- Keep it short: one question, about 8 bars.

Tell Chris the file path and to paste it into strudel.cc. Don't say the answer.

$ARGUMENTS
