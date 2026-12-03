import { emptyDeck, type DeckState } from "./deck";

const KEY = "konicek:deck";

type Store = Pick<Storage, "getItem" | "setItem">;

/** Loads saved decisions, or an empty deck on the first visit. */
export function loadDeck(store: Store = localStorage): DeckState {
  const saved = store.getItem(KEY);
  return saved ? JSON.parse(saved) : emptyDeck;
}

/** Saves decisions so they survive a page reload. */
export function saveDeck(state: DeckState, store: Store = localStorage) {
  store.setItem(KEY, JSON.stringify(state));
}
