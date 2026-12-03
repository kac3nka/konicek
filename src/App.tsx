import { useEffect, useState } from "react";
import DeckScreen from "./components/DeckScreen";
import DistanceFilter from "./components/DistanceFilter";
import FakeChat from "./components/FakeChat";
import Header from "./components/Header";
import HorseDetail from "./components/HorseDetail";
import MatchModal from "./components/MatchModal";
import MatchesScreen from "./components/MatchesScreen";
import OutOfHorses from "./components/OutOfHorses";
import { horses, type Horse } from "./data/horses";
import { decide, emptyDeck, isMatch, matches, remaining, undo, type Choice } from "./logic/deck";
import { loadDeck, saveDeck } from "./logic/storage";

type Screen =
  | { name: "deck" }
  | { name: "matches" }
  | { name: "detail"; horse: Horse }
  | { name: "chat"; horse: Horse };

/** Root of the Koníček app: holds the deck and switches screens. */
export default function App() {
  const [deck, setDeck] = useState(loadDeck);
  useEffect(() => saveDeck(deck), [deck]);
  const [screen, setScreen] = useState<Screen>({ name: "deck" });
  const [newMatch, setNewMatch] = useState<Horse | null>(null);
  const [maxKm, setMaxKm] = useState(Infinity);
  const nearby = horses.filter((h) => h.distanceKm <= maxKm);
  const current = remaining(nearby, deck)[0];
  const matched = matches(horses, deck);

  function choose(choice: Choice) {
    setDeck(decide(deck, current.id, choice));
    if (isMatch(current, choice)) setNewMatch(current);
  }

  function openChat(horse: Horse) {
    setNewMatch(null);
    setScreen({ name: "chat", horse });
  }

  return (
    <main className="mx-auto flex h-dvh max-w-md flex-col gap-4 overflow-hidden p-4">
      {screen.name === "deck" && (
        <>
          <Header matchCount={matched.length} onShowMatches={() => setScreen({ name: "matches" })} />
          <DistanceFilter maxKm={maxKm} onChange={setMaxKm} />
          {current ? (
            <DeckScreen
              current={current}
              keysEnabled={!newMatch}
              canUndo={deck.decisions.length > 0}
              onChoose={choose}
              onUndo={() => setDeck(undo(deck))}
            />
          ) : (
            <OutOfHorses onRestart={() => setDeck(emptyDeck)} />
          )}
        </>
      )}
      {screen.name === "matches" && (
        <MatchesScreen
          matches={matched}
          onBack={() => setScreen({ name: "deck" })}
          onSelect={(horse) => setScreen({ name: "detail", horse })}
        />
      )}
      {screen.name === "detail" && (
        <HorseDetail
          horse={screen.horse}
          onBack={() => setScreen({ name: "matches" })}
          onMessage={() => openChat(screen.horse)}
        />
      )}
      {screen.name === "chat" && <FakeChat horse={screen.horse} onBack={() => setScreen({ name: "matches" })} />}
      {newMatch && (
        <MatchModal horse={newMatch} onClose={() => setNewMatch(null)} onMessage={() => openChat(newMatch)} />
      )}
    </main>
  );
}
