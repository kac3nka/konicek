const options = [
  { km: Infinity, label: "Všude (i Trója)" },
  { km: 10, label: "Do 10 km" },
  { km: 50, label: "Do 50 km" },
  { km: 250, label: "Do 250 km" },
];

type Props = { maxKm: number; onChange: (km: number) => void };

/** Select for the maximum distance of shown horses. */
export default function DistanceFilter({ maxKm, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm font-semibold">
      Vzdálenost:
      <select
        value={maxKm}
        onChange={(e) => onChange(Number(e.target.value))}
        className="rounded-full border-2 border-horse-dark bg-white px-3 py-1 focus-visible:outline-4 focus-visible:outline-carrot"
      >
        {options.map((o) => (
          <option key={o.label} value={o.km}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
