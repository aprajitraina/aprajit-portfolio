import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  build: { rolldownOptions: { input: { home: "index.html", archive: "archive/index.html" } } },
  plugins: [react(), tailwindcss()],
});
