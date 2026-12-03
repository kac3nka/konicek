import type { Choice } from "../logic/deck";

type Props = { canUndo: boolean; onChoose: (choice: Choice) => void; onUndo: () => void };

const round =
  "grid place-items-center rounded-full border-4 border-horse-dark bg-white shadow-[4px_4px_0_var(--color-horse-dark)] transition active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:shadow-none focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot";
const big = `${round} size-18 text-3xl`;
const small = `${round} size-12 text-xl`;

/** Undo, no, carrot super like and yes buttons under the card. */
export default function ActionButtons({ canUndo, onChoose, onUndo }: Props) {
  return (
    <div className="flex items-center justify-center gap-5">
      <button type="button" onClick={onUndo} disabled={!canUndo} aria-label="Vrátit posledního koně" className={small}>
        ↺
      </button>
      <button type="button" onClick={() => onChoose("nope")} aria-label="Ne, další kůň" className={`${big} text-horse-dark`}>
        ✕
      </button>
      <button type="button" onClick={() => onChoose("like")} aria-label="Ano, líbí se mi" className={`${big} text-heart`}>
        ♥
      </button>
      <button type="button" onClick={() => onChoose("super")} aria-label="Super like, dát mrkev" className={small}>
        🥕
      </button>
    </div>
  );
}
