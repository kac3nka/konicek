import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // relative paths, so the build works under https://<user>.github.io/<repo>/
  base: "./",
  plugins: [react(), tailwindcss()],
});
