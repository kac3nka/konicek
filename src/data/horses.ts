import raw from "../../podklady/kone.json";

export type Horse = {
  id: string;
  name: string;
  age: number;
  breed: string;
  distanceKm: number;
  likesYou: boolean;
  bio: string;
  interests: string[];
  photo: string;
};

const photos = import.meta.glob<string>("../../podklady/kone/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});

/** All horses, with `photo` resolved to a servable URL. */
export const horses: Horse[] = raw.map((h) => ({
  ...h,
  photo: photos[`../../podklady/${h.photo}`],
}));
