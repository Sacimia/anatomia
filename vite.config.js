import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" faz o site funcionar em qualquer pasta (GitHub Pages, servidor local, artifact).
export default defineConfig({
  base: "./",
  // Vite DevTools só no "npm run dev" (tire o apply para usar também no build)
  devtools: {
    apply: "serve",
  },
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // o worker do pdf.js vem como .mjs; alguns servidores não o entregam
        // como JavaScript, então ele sai com extensão .js
        assetFileNames: (a) =>
          a.names?.[0]?.endsWith(".mjs") || a.name?.endsWith(".mjs")
            ? "assets/[name]-[hash].js"
            : "assets/[name]-[hash][extname]",
      },
    },
    base: '/anatomia/',
  },
});
