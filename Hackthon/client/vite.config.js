import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    target: "es2020",
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("three") || id.includes("@react-three")) {
            return "three-vendor";
          }
          if (id.includes("react-dom") || id.includes("react-router") || id.includes("/react/")) {
            return "react-vendor";
          }
          if (id.includes("xlsx") || id.includes("jspdf") || id.includes("docx") || id.includes("html5-qrcode")) {
            return "admin-docs-vendor";
          }
          if (id.includes("react-icons")) {
            return "icons-vendor";
          }
          return undefined;
        },
      },
    },
  },
})
