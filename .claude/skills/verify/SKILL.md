---
name: verify
description: How to run and drive the Koníček app in the Browser pane to verify a change end to end.
---

# Verify Koníček

## Launch

- Restart the dev server before verifying (`preview_stop` + `preview_start` with name `konicek` from `.claude/launch.json`). After many edits the Vite watcher on Windows can serve stale modules.
- Reset state first: `localStorage.clear()` in the page, then reload. Keys: `konicek:deck` (decisions), `konicek:dark` (theme).
- Use `resize_window` preset `mobile` (the app is mobile-first); `colorScheme` dark/light tests the system theme.

## Drive

- Read state without screenshots: `document.querySelector('article')?.ariaLabel` (current horse), `header button:last-child` text (match count), `dialog[open]` (match popup).
- Keys go to `window`: ← no, → yes, ↑ carrot, Backspace undo. Drag the card with `left_click_drag` (take a screenshot first, coordinates need it).
- Horse order and `likesYou` come from `podklady/kone.json`: Bára (match), Trojan, Pepík (no match), Hvězda (match, 12 km), …
- Flows worth driving: drag → match popup → chat → back; keys incl. ↑ on Hvězda; matches → detail; undo; reload persistence; 10 km filter → out of horses → restart.

## Gotchas

- Focus stays on the distance `<select>` after changing it; arrow keys then change the filter, not the card. Blur it first.
- Back up `konicek:deck` outside the page (not on `window`) before corrupting it: navigation wipes `window`.
