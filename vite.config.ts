import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["e5d53376542d.ngrok-free.app"]
  },
  build: {
    outDir: "dist",
    sourcemap: true
  }
});
