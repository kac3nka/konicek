import type { Horse } from "../data/horses";

/** Formats distance in Czech, e.g. "3 km od tebe" or "200 m od tebe". */
export function formatDistance(km: number) {
  return km < 1 ? `${Math.round(km * 1000)} m od tebe` : `${km} km od tebe`;
}

/** Profile card of one horse: photo, name, age, breed, distance, bio and interests. */
export default function HorseCard({ horse }: { horse: Horse }) {
  return (
    <article
      aria-label={`${horse.name}, ${horse.age} let`}
      className="flex h-full flex-col overflow-hidden rounded-3xl border-4 border-horse-dark bg-white shadow-[6px_6px_0_var(--color-horse-dark)]"
    >
      <img
        src={horse.photo}
        alt={`Fotka koně ${horse.name}`}
        draggable={false}
        className="min-h-0 flex-1 w-full object-cover select-none"
      />
      <div className="border-t-4 border-dashed border-horse-dark/40 p-4">
        <h2 className="font-hand text-5xl leading-none font-bold">
          {horse.name}, {horse.age}
        </h2>
        <p className="mt-1 text-sm text-horse">
          {horse.breed} · {formatDistance(horse.distanceKm)}
        </p>
        <p className="mt-2 text-base">{horse.bio}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Zájmy">
          {horse.interests.map((tag) => (
            <li
              key={tag}
              className="rounded-full border-2 border-horse-dark bg-hay px-3 py-0.5 text-sm"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
