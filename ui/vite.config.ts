import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works at /sahilsoni.ca/ (GitHub Pages
  // project URL), at the custom domain root, and inside /v1, /v2 folders.
  base: "./",
});
