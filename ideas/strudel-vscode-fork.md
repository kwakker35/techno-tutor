# Sidequest: fork the Strudel VS Code extension

Logged 2026-12-24. Parked: Chris will explore it another day. This is a software project, separate from the lessons.

## The idea

Fork the extension (`cmillsdev.strudelvs`) and build the fork agentically, with coding agents doing the work.

- Put the visuals in **their own tab**, not in the small sidebar panel drawn over the audio switch.
- Get the visuals that fail today working there: punchcard, scope, spectrum and sliders.
- Maybe bring the **Strudel web UI** into a panel.

**Goal:** if it works, Chris would love to contribute it back to the maintainer. The fork is the workshop, not the destination.

## Is it possible?

First impressions, nothing built or tested yet.

| Option | Looks possible? | Notes |
| --- | --- | --- |
| A. Visuals in their own tab | Yes | VS Code extensions can open a web page as an editor tab (a webview panel). It can sit beside the code. |
| B. Strudel's own editor in a tab | Probably | Strudel publishes its editor as packages. The hard part is keeping it in step with the file on disk. |
| C. The strudel.cc site in a tab | Unknown | The site may refuse to be embedded, and code would still need copying across. |

Starting suggestion: A first, as the smallest useful version. Look at B only if A isn't enough.

## Known so far (version 2.1.0)

- The sidebar view already runs the audio and draws `.pianoroll()` on one shared canvas.
- The `_` visuals aren't supported. The extension's own help text says so.
- `slider()` is rewritten to `sliderWithID()`, which is never defined, so it errors.
- Plain `.scope()` and `.spectrum()` exist in the bundle. Untested in the panel.
- `.punchcard()` registers a painter, but nothing in the bundle appears to call it.

## To explore

- Can several visuals each have their own canvas in the tab?
- Can audio move to the new tab, or must it stay in the sidebar view? The scope and spectrum need the audio data.
- Should a slider write its value back into the file?
- What would the maintainer accept, and in what size of pull request? Ask before building much.
- What does "fully agentic" need: tests, a way for an agent to see the visuals, and a build it can run?

## Links

- Extension source: https://codeberg.org/cmillsdev/strudel-vscode (AGPL-3.0, so a published fork must stay open under the same licence)
- Original extension: https://framagit.org/roipoussiere/strudel-vscode
- Strudel visuals: https://strudel.cc/learn/visual-feedback/
