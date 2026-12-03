import type { Horse } from "../data/horses";

/** Round horse portrait cropped to the head. */
export default function Avatar({ horse, size = "size-24" }: { horse: Horse; size?: string }) {
  return (
    <img
      src={horse.photo}
      alt=""
      className={`${size} rounded-full border-4 border-horse-dark bg-hay object-cover object-[50%_35%]`}
    />
  );
}
