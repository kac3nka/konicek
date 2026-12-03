# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Koníček is a "Tinder for horses" built at a workshop (AI jam #2). It is frontend only: no backend and no login. The assignment is in `podklady/brief.md` and the screen sketch is in `podklady/skica.png`. The UI is in Czech, with playful horse puns. The README lists the workshop checkpoint branches `krok-1`…`krok-6` on `origin`.

Constraints from the brief:

- The stack is React + TypeScript + Vite, npm, Tailwind CSS v4, `motion` and Vitest. Add no other libraries without asking.
- Use warm colors and a font with character. No purple gradient and no generic "AI look".
- Design mobile-first, but it must also look good on desktop.
- Accessibility: usable by keyboard, labels for screen readers, and respect for `prefers-reduced-motion`.

## Commands

```powershell
npm run dev                                   # dev server (http://localhost:5173)
npm test                                      # all Vitest tests (vitest run)
npx vitest run src/logic/deck.test.ts         # one test file
npx vitest run -t "undo brings"               # tests whose name matches
npx tsc -b                                    # type-check only
npm run build                                 # type-check + production build to dist/
```

There is no linter configured. Prettier (`.prettierrc.json`, `printWidth` 110) runs automatically after every Edit/Write via the PostToolUse hook in `.claude/settings.json` → `.claude/hooks/format.mjs`; it skips paths in `.prettierignore` (`podklady/`, `dist`). Format everything by hand with `npx prettier --write .`. `.claude/launch.json` defines the `konicek` dev server for the Browser pane.

## Architecture

**The state is a list of decisions.** `src/logic/deck.ts` holds pure functions over `DeckState = { decisions: { id, choice }[] }`, where `choice` is `nope`, `like` or `super`. Everything else is derived from that list:

- `remaining(horses, state)` gives the horses not decided yet, so the current card is `remaining(...)[0]`.
- `matches(horses, state)` gives the liked horses that have `likesYou`, with an `isSuper` flag.
- `undo` drops the last decision.

Don't add separate "seen" or "matches" state; derive it instead.

**Persistence.** `App` loads the deck with `loadDeck()` and saves it on every change through `src/logic/storage.ts`, under the `localStorage` key `konicek:deck`. The storage functions take an injectable store, so the tests use a fake one. Dark mode is stored separately under `konicek:dark` (see `src/logic/useDarkMode.ts`).

**Data.** `src/data/horses.ts` imports `podklady/kone.json` and resolves each `photo` path (`kone/x.svg`) to a URL through `import.meta.glob` over `podklady/kone/*.svg`. To add a horse, add a JSON entry plus a matching SVG; the pictures are 600×800 portraits.

**Screens.** `App.tsx` holds the deck, a `Screen` union (`deck | matches | detail | chat`, where detail and chat carry a horse), the distance filter and the "new match" popup state. The distance filter only narrows which horses are offered (`remaining(nearby, …)`). Matches are always computed over all horses.

**Controls.** `DeckScreen` owns the keyboard shortcuts on `window`: ← no, → yes, ↑ carrot super like, Backspace undo. They are turned off while the match popup is open and ignored when a `<select>` has focus. It also passes the exit direction to `AnimatePresence custom`, which `SwipeCard`'s exit variant uses to fly the card out. `SwipeCard` is absolutely positioned, so the outgoing and incoming cards can overlap.

**Match popup.** `MatchModal` uses the native `<dialog>` with `showModal()`, which provides the focus trap, Esc and the backdrop.

**Styling.** The design tokens live in `src/index.css` under `@theme`: `cream`, `card`, `hay`, `carrot`, `horse`, `horse-dark`, `heart` and `font-hand` (Caveat, loaded from Google Fonts in `index.html`). Dark mode doesn't use `dark:` variants. The `.dark` class on `<html>` overrides the same token variables. Use the tokens (`bg-card`, not `bg-white`) so dark mode keeps working. `MotionConfig reducedMotion="user"` in `main.tsx` handles reduced motion for the `motion` animations, and the CSS animations use `motion-safe:`.

## Gotchas found in this repo

- In the current Chromium, `element.scrollIntoView()` returns a Promise. A `useEffect(() => el.scrollIntoView())` with an implicit return then crashes React with "destroy is not a function". Write effect bodies with braces.
- On Windows, the Vite file watcher sometimes misses rapid successive edits to one file. The page then runs a stale module (for example "X is not defined" although the import exists on disk). Restart the dev server instead of changing the code.
- In Windows PowerShell 5.1, a `git commit -m` message containing `„“` or `"` quotes gets split into pathspecs. Write the message to a file and use `git commit -F <file>`.
