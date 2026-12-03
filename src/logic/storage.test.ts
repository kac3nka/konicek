import { describe, expect, it } from "vitest";
import { decide, emptyDeck } from "./deck";
import { loadDeck, saveDeck } from "./storage";

function fakeStore() {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe("storage", () => {
  it("returns an empty deck on the first visit", () => {
    expect(loadDeck(fakeStore())).toEqual(emptyDeck);
  });

  it("loads what was saved", () => {
    const store = fakeStore();
    const state = decide(emptyDeck, "bara", "like");
    saveDeck(state, store);
    expect(loadDeck(store)).toEqual(state);
  });

  it("returns an empty deck when the saved data is corrupt", () => {
    const store = fakeStore();
    store.setItem("konicek:deck", "{broken");
    expect(loadDeck(store)).toEqual(emptyDeck);
  });
});
