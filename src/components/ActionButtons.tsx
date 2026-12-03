type Props = { onNope: () => void; onLike: () => void };

const base =
  "grid size-18 place-items-center rounded-full border-4 border-horse-dark bg-white text-3xl shadow-[4px_4px_0_var(--color-horse-dark)] transition active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot";

/** The ✕ (no) and ♥ (yes) buttons under the card. */
export default function ActionButtons({ onNope, onLike }: Props) {
  return (
    <div className="flex justify-center gap-12">
      <button type="button" onClick={onNope} aria-label="Ne, další kůň" className={`${base} text-horse-dark`}>
        ✕
      </button>
      <button type="button" onClick={onLike} aria-label="Ano, líbí se mi" className={`${base} text-heart`}>
        ♥
      </button>
    </div>
  );
}
