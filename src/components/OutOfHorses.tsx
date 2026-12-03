/** Funny screen shown when every horse has been decided. */
export default function OutOfHorses({ onRestart }: { onRestart: () => void }) {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 rounded-3xl border-4 border-dashed border-horse-dark/50 p-6 text-center">
      <p className="text-7xl" aria-hidden>
        🐴💨
      </p>
      <h2 className="font-hand text-5xl font-bold">Došli koně!</h2>
      <p className="text-lg">
        Prohnala jsi celou stáj. Víc koní v okolí nemáme, i Hopík z dětského pokoje už je vyřízený.
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="rounded-full border-4 border-horse-dark bg-carrot px-6 py-2 text-lg font-bold text-white hover:bg-carrot-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-horse-dark"
      >
        Osedlat znovu ↺
      </button>
    </section>
  );
}
