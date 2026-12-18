import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { rolldownOptions: { input: ["index.html", "music/index.html"] } },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
})
