import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import { decide, emptyDeck, isMatch, matches, remaining, undo } from "./deck";

const horse = (id: string, likesYou: boolean): Horse => ({
  id,
  name: id,
  age: 5,
  breed: "Test",
  distanceKm: 1,
  likesYou,
  bio: "",
  interests: [],
  photo: "",
});

const fan = horse("fan", true);
const shy = horse("shy", false);
const all = [fan, shy];

describe("isMatch", () => {
  it("is a match only when I like a horse that likes me", () => {
    expect(isMatch(fan, "like")).toBe(true);
    expect(isMatch(fan, "super")).toBe(true);
    expect(isMatch(fan, "nope")).toBe(false);
    expect(isMatch(shy, "like")).toBe(false);
  });
});

describe("deck", () => {
  it("starts with all horses remaining and no matches", () => {
    expect(remaining(all, emptyDeck)).toEqual(all);
    expect(matches(all, emptyDeck)).toEqual([]);
  });

  it("removes a decided horse from remaining", () => {
    const state = decide(emptyDeck, "fan", "nope");
    expect(remaining(all, state)).toEqual([shy]);
  });

  it("collects matches with the super-like flag", () => {
    const state = decide(decide(emptyDeck, "fan", "super"), "shy", "like");
    expect(matches(all, state)).toEqual([{ horse: fan, isSuper: true }]);
    expect(remaining(all, state)).toEqual([]);
  });

  it("undo brings the last horse back", () => {
    const state = undo(decide(emptyDeck, "fan", "like"));
    expect(remaining(all, state)).toEqual(all);
    expect(matches(all, state)).toEqual([]);
  });
});
