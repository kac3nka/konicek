import type { Horse } from "../data/horses";
import BackButton from "./BackButton";
import HorseCard from "./HorseCard";

type Props = { horse: Horse; onBack: () => void; onMessage: () => void };

/** Full profile of a matched horse with a "write a message" button. */
export default function HorseDetail({ horse, onBack, onMessage }: Props) {
  return (
    <section className="flex min-h-0 flex-1 flex-col gap-4">
      <BackButton onClick={onBack} />
      <div className="min-h-0 flex-1">
        <HorseCard horse={horse} />
      </div>
      <button
        type="button"
        onClick={onMessage}
        className="rounded-full border-4 border-horse-dark bg-carrot py-2 text-lg font-bold text-white hover:bg-carrot-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-horse-dark"
      >
        Napsat zprávu
      </button>
    </section>
  );
}
