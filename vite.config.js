import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Durante o desenvolvimento (`npm run dev`), o Vite serve só o front-end na porta 5173
// e repassa as chamadas de /api para o servidor Node (`npm run dev:api`, porta 3000).
// Em produção, `vite build` gera `dist/` e o server.mjs serve tudo numa porta só.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3000'
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
