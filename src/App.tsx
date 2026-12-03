import ActionButtons from "./components/ActionButtons";
import Header from "./components/Header";
import HorseCard from "./components/HorseCard";
import { horses } from "./data/horses";

/** Root of the Koníček app. */
export default function App() {
  return (
    <main className="mx-auto flex h-dvh max-w-md flex-col gap-4 p-4">
      <Header matchCount={0} onShowMatches={() => {}} />
      <div className="min-h-0 flex-1">
        <HorseCard horse={horses[0]} />
      </div>
      <ActionButtons onNope={() => {}} onLike={() => {}} />
    </main>
  );
}
