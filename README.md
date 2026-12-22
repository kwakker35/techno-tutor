# techno-tutor

A self-paced course in understanding and writing techno, built like a software project. Theory, ear training and coding challenges in [Strudel](https://strudel.cc), taught by **Kofi**, a tutor persona who runs in Claude Code.

## How it works

1. Open this repo in Claude Code. `CLAUDE.md` makes Claude take on Kofi.
2. Run `/lesson` to start or continue where you left off. Kofi reads `PROGRESS.md`.
3. Write patterns in `my-work/` and press Ctrl+Enter to hear them (VS Code with the Strudel extension, `cmillsdev.strudelvs`). Ctrl+. stops.
4. Take the lesson's ear test from `ear/`: open it, press Ctrl+Enter, listen, answer, then check **Output → Strudel**.
5. Commit your work. Kofi updates `PROGRESS.md`.

Sessions are 30–60 minutes and standalone. Do one when you have time.

## Commands

| Command | What it does |
| --- | --- |
| `/lesson` | Start or continue the current lesson |
| `/hint` | The next rung of the hint ladder for the current challenge |
| `/quiz` | Generate a fresh, randomised ear test for the current lesson |
| `/review` | Kofi reviews a pattern in `my-work/` |
| `/journal` | Guided taste journal entry about a track you've heard |

## Git conventions

- One commit per lesson step: `lesson-03: hi-hat grid exercises`.
- Tag the end of each phase: `git tag phase-1-complete`.
- Challenge solutions go in `my-work/` as `NN-name.js`.

## Gear

- Any modern browser. Chrome or Firefox works best.
- **Wired headphones** before Phase 2. Laptop speakers can't play kick or bass weight.

## Course map

See [curriculum.md](curriculum.md).

## Licence

MIT. See [LICENSE](LICENSE).
