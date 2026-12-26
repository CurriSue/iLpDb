import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH wird im Deploy-Workflow auf /iLpDb/ gesetzt (GitHub Pages).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? "/",
});
