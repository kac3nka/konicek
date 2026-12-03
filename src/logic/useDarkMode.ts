import { useEffect, useState } from "react";

const KEY = "konicek:dark";

/** Initial theme: the saved choice, else the system preference. */
function initialDark() {
  const saved = localStorage.getItem(KEY);
  return saved ? saved === "1" : matchMedia("(prefers-color-scheme: dark)").matches;
}

/** Dark-mode state, applied as the `dark` class on <html> and remembered. */
export function useDarkMode() {
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem(KEY, dark ? "1" : "0");
  }, [dark]);

  return [dark, () => setDark((d) => !d)] as const;
}
