type Props = { matchCount: number; onShowMatches: () => void };

/** Top bar with the logo and the matches button. */
export default function Header({ matchCount, onShowMatches }: Props) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="font-hand text-4xl font-bold">🐴 Koníček</h1>
      <button
        type="button"
        onClick={onShowMatches}
        className="rounded-full border-2 border-horse-dark bg-white px-4 py-1 font-semibold focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-carrot"
      >
        💘 Shody ({matchCount})
      </button>
    </header>
  );
}
