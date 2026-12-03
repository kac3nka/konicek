import { useEffect, useRef } from "react";
import type { Horse } from "../data/horses";
import Avatar from "./Avatar";

type Props = { horse: Horse; onClose: () => void; onMessage: () => void };

/** "Je to shoda!" popup shown after a mutual like. */
export default function MatchModal({ horse, onClose, onMessage }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const keepLookingRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ref.current?.showModal();
    keepLookingRef.current?.focus();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      aria-labelledby="match-title"
      className="m-auto w-[min(22rem,90vw)] rounded-3xl border-4 border-horse-dark bg-cream p-6 text-center text-horse-dark shadow-[6px_6px_0_var(--color-horse-dark)] backdrop:bg-horse-dark/60 motion-safe:animate-[pop_0.35s_ease-out]"
    >
      <h2 id="match-title" className="font-hand text-5xl font-bold">
        Je to shoda! 💘
      </h2>
      <div className="my-5 flex justify-center gap-3">
        <span className="grid size-24 place-items-center rounded-full border-4 border-horse-dark bg-hay font-hand text-4xl font-bold">
          TY
        </span>
        <Avatar horse={horse} />
      </div>
      <p className="mb-5">Ty a {horse.name} se máte rádi. Tohle je víc než jen koníček!</p>
      <button
        type="button"
        onClick={onMessage}
        className="w-full rounded-full border-4 border-horse-dark bg-carrot py-2 text-lg font-bold text-white hover:bg-carrot-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-horse-dark"
      >
        Napsat zprávu
      </button>
      <button
        type="button"
        ref={keepLookingRef}
        onClick={onClose}
        className="mt-3 underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-carrot"
      >
        Hledat dál
      </button>
    </dialog>
  );
}
