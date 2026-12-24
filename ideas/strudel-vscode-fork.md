# Moved out: Strudel VS Code extension

Logged 2026-12-24. **Moved out of the course the same day.** Chris is now running this as a separate software project, aiming to contribute to the Strudel VS Code extension (`cmillsdev.strudelvs`).

## For Kofi

- It isn't part of the lessons. Don't plan it, build it or track it here.
- It doesn't count as a course session, a Make or a win.
- If Chris brings it up in a lesson, a quick chat is fine, then point him back to the lesson. The work happens elsewhere.
- Keep teaching with the extension as it is today. If a new version changes what works, update the list below.

## What works in the extension today (version 2.1.0)

This still matters for lessons that use visuals.

- `.pianoroll()` works. It draws in the sidebar panel.
- The `_` visuals (such as `_pianoroll()` and `_scope()`) don't work.
- `slider()` gives an error.
- Plain `.scope()` and `.spectrum()` are untested in the panel. `listen/visuals-panel.js` tests them.
- `.punchcard()` probably draws nothing.
