import { emptyDeck, type DeckState } from "./deck";

const KEY = "konicek:deck";

type Store = Pick<Storage, "getItem" | "setItem">;

/** Loads saved decisions, or an empty deck on the first visit or when the saved data is corrupt. */
export function loadDeck(store: Store = localStorage): DeckState {
  const saved = store.getItem(KEY);
  if (!saved) return emptyDeck;
  try {
    return JSON.parse(saved);
  } catch {
    return emptyDeck;
  }
}

/** Saves decisions so they survive a page reload. */
export function saveDeck(state: DeckState, store: Store = localStorage) {
  store.setItem(KEY, JSON.stringify(state));
}
