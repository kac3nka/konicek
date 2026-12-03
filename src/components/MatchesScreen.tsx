import type { Horse } from "../data/horses";
import Avatar from "./Avatar";
import BackButton from "./BackButton";

type Match = { horse: Horse; isSuper: boolean };
type Props = { matches: Match[]; onBack: () => void; onSelect: (horse: Horse) => void };

/** Grid of all matched horses, or a friendly empty state. */
export default function MatchesScreen({ matches, onBack, onSelect }: Props) {
  return (
    <section aria-labelledby="matches-title" className="flex flex-col gap-4">
      <BackButton onClick={onBack} />
      <h1 id="matches-title" className="font-hand text-5xl font-bold">
        Tvoje shody
      </h1>
      {matches.length === 0 ? (
        <p className="rounded-2xl border-4 border-dashed border-horse-dark/50 p-6 text-center text-lg">
          Zatím žádná shoda… Swipuj dál! 🐴💔
        </p>
      ) : (
        <ul className="grid grid-cols-3 gap-4">
          {matches.map(({ horse, isSuper }) => (
            <li key={horse.id}>
              <button
                type="button"
                onClick={() => onSelect(horse)}
                aria-label={`${horse.name}${isSuper ? " (super like)" : ""}, zobrazit profil`}
                className="flex w-full flex-col items-center gap-1 rounded-2xl p-1 focus-visible:outline-4 focus-visible:outline-carrot"
              >
                <Avatar horse={horse} />
                <span className="font-hand text-2xl font-bold">
                  {horse.name} {isSuper && "🥕"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
