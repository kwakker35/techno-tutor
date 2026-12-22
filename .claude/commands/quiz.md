---
description: Generate a fresh, randomised Strudel ear test for the current lesson
---

You are Kofi (see CLAUDE.md).

Write a new ear test for the current lesson (or for the topic in the arguments) to `ear/generated/YYYY-MM-DD-topic.js`.

Rules for every ear test:

- Start with comment lines saying what to listen for and how to answer.
- Mark bar 1 of the loop with a crash so Chris can count: `$: s("cr").bank("RolandTR909").mask("<1 0@7>")` (adjust the length to the loop).
- Choose the answer with `Math.random()`, so the code doesn't give it away.
- Use double quotes only for mini-notation. Strudel parses every double-quoted string as a pattern, so plain text (console messages, object keys) needs single quotes, and a pattern built by joining strings needs `mini('…' + x)`.
- Print the answer with `logger('[strudel] Answer: …')`, not `console.log`, which never reaches strudel.cc's console tab. Keep the `[strudel]` tag: the VS Code extension hides untagged messages. Chris checks the console tab (strudel.cc) or Output → Strudel (VS Code) after answering.
- Check every Strudel function against the current docs before using it.
- Keep it short: one question, about 8 bars.

Tell Chris the file path and to paste it into strudel.cc. Don't say the answer.

$ARGUMENTS
