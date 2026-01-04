import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/real-estate-api": {
        target: "http://localhost",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
