import type { Horse } from "../data/horses";

export type Choice = "nope" | "like" | "super";
export type Decision = { id: string; choice: Choice };
export type DeckState = { decisions: Decision[] };

export const emptyDeck: DeckState = { decisions: [] };

/** A like (or carrot super like) to a horse that likes you back is a match. */
export function isMatch(horse: Horse, choice: Choice) {
  return choice !== "nope" && horse.likesYou;
}

/** Records a decision about a horse. */
export function decide(state: DeckState, id: string, choice: Choice): DeckState {
  return { decisions: [...state.decisions, { id, choice }] };
}

/** Removes the last decision. */
export function undo(state: DeckState): DeckState {
  return { decisions: state.decisions.slice(0, -1) };
}

/** Horses not decided yet, in their original order. */
export function remaining(horses: Horse[], state: DeckState) {
  const seen = new Set(state.decisions.map((d) => d.id));
  return horses.filter((h) => !seen.has(h.id));
}

/** Matched horses, in the order they were matched, with the super-like flag. */
export function matches(horses: Horse[], state: DeckState) {
  return state.decisions.flatMap((d) => {
    const horse = horses.find((h) => h.id === d.id);
    return horse && isMatch(horse, d.choice) ? [{ horse, isSuper: d.choice === "super" }] : [];
  });
}
