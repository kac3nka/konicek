import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import type { Horse } from "../data/horses";
import type { Choice } from "../logic/deck";
import ActionButtons from "./ActionButtons";
import SwipeCard from "./SwipeCard";

const directionOf: Record<Choice, number> = { nope: -1, like: 1, super: 1 };

type Props = { current: Horse | undefined; keysEnabled: boolean; onChoose: (choice: Choice) => void };

/** The swipeable card stack with buttons and arrow-key controls. */
export default function DeckScreen({ current, keysEnabled, onChoose }: Props) {
  const [exitDir, setExitDir] = useState(0);

  function choose(choice: Choice) {
    if (!current) return;
    setExitDir(directionOf[choice]);
    onChoose(choice);
  }

  useEffect(() => {
    if (!keysEnabled) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") choose("nope");
      if (e.key === "ArrowRight") choose("like");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence custom={exitDir}>
          {current && (
            <SwipeCard key={current.id} horse={current} onSwipe={(dir) => choose(dir === 1 ? "like" : "nope")} />
          )}
        </AnimatePresence>
      </div>
      <ActionButtons onNope={() => choose("nope")} onLike={() => choose("like")} />
    </>
  );
}
