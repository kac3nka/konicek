import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import type { Horse } from "../data/horses";
import type { Choice } from "../logic/deck";
import ActionButtons from "./ActionButtons";
import SwipeCard from "./SwipeCard";

const directionOf: Record<Choice, number> = { nope: -1, like: 1, super: 1 };
const keyChoices: Record<string, Choice> = { ArrowLeft: "nope", ArrowRight: "like", ArrowUp: "super" };

type Props = {
  current: Horse;
  keysEnabled: boolean;
  canUndo: boolean;
  onChoose: (choice: Choice) => void;
  onUndo: () => void;
};

/** The swipeable card with buttons and keyboard controls (←, →, ↑, Backspace). */
export default function DeckScreen({ current, keysEnabled, canUndo, onChoose, onUndo }: Props) {
  const [exitDir, setExitDir] = useState(0);
  const [flying, setFlying] = useState(false);

  /** Decides the current horse; ignored while the previous card is still flying out. */
  function choose(choice: Choice) {
    if (flying) return;
    setFlying(true);
    setExitDir(directionOf[choice]);
    onChoose(choice);
  }

  function undo() {
    if (flying) return;
    setFlying(true);
    setExitDir(0);
    onUndo();
  }

  useEffect(() => {
    if (!keysEnabled) return;
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLSelectElement) return;
      const choice = keyChoices[e.key];
      if (choice) {
        e.preventDefault();
        choose(choice);
      }
      if (e.key === "Backspace" && canUndo) undo();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence custom={exitDir} onExitComplete={() => setFlying(false)}>
          <SwipeCard
            key={current.id}
            horse={current}
            onSwipe={(dir) => choose(dir === 1 ? "like" : "nope")}
          />
        </AnimatePresence>
      </div>
      <ActionButtons canUndo={canUndo} onChoose={choose} onUndo={undo} />
    </>
  );
}
