import fs from "fs"
import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// Standalone pages, one folder each (<slug>/index.html), listed in pages.json.
// Each is its own entry: own <head>, own script, own styles. The homepage
// stays the root entry. scripts/prerender.mjs reads the same list.
const slugs: string[] = JSON.parse(fs.readFileSync(path.resolve(__dirname, "pages.json"), "utf8"))
const input: Record<string, string> = { main: path.resolve(__dirname, "index.html") }
for (const slug of slugs) {
  input[slug] = path.resolve(__dirname, slug, "index.html")
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // absolute, so pages in sub-folders find /assets/ (was './')
  base: '/',
  // inspectAttr writes source file paths into the markup: dev server only
  plugins: [command === "serve" && inspectAttr(), react()],
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: { input },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
