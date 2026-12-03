import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import ActionButtons from "./components/ActionButtons";
import Header from "./components/Header";
import SwipeCard from "./components/SwipeCard";
import { horses } from "./data/horses";
import { decide, emptyDeck, matches, remaining, type Choice } from "./logic/deck";

const directionOf: Record<Choice, number> = { nope: -1, like: 1, super: 1 };

/** Root of the Koníček app. */
export default function App() {
  const [deck, setDeck] = useState(emptyDeck);
  const [exitDir, setExitDir] = useState(0);
  const current = remaining(horses, deck)[0];

  function choose(choice: Choice) {
    if (!current) return;
    setExitDir(directionOf[choice]);
    setDeck((d) => decide(d, current.id, choice));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") choose("nope");
      if (e.key === "ArrowRight") choose("like");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <main className="mx-auto flex h-dvh max-w-md flex-col gap-4 overflow-hidden p-4">
      <Header matchCount={matches(horses, deck).length} onShowMatches={() => {}} />
      <div className="relative min-h-0 flex-1">
        <AnimatePresence custom={exitDir}>
          {current && (
            <SwipeCard
              key={current.id}
              horse={current}
              onSwipe={(dir) => choose(dir === 1 ? "like" : "nope")}
            />
          )}
        </AnimatePresence>
      </div>
      <ActionButtons onNope={() => choose("nope")} onLike={() => choose("like")} />
    </main>
  );
}
