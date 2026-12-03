import { useDarkMode } from "../logic/useDarkMode";

type Props = { matchCount: number; onShowMatches: () => void };

const pill =
  "rounded-full border-2 border-horse-dark bg-card px-3 py-1 font-semibold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-carrot";

/** Top bar with the logo, dark-mode toggle and the matches button. */
export default function Header({ matchCount, onShowMatches }: Props) {
  const [dark, toggleDark] = useDarkMode();

  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="font-hand text-4xl font-bold">🐴 Koníček</h1>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={toggleDark}
          aria-pressed={dark}
          aria-label="Tmavý režim"
          className={pill}
        >
          {dark ? "☀️" : "🌙"}
        </button>
        <button type="button" onClick={onShowMatches} className={pill}>
          💘 Shody ({matchCount})
        </button>
      </div>
    </header>
  );
}
