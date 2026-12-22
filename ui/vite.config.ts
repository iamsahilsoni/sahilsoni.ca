import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The site is served from the domain root (sahilsoni.ca), and pages like
  // /ai/rag are nested, so asset paths must start from the root.
  base: "/",
});
