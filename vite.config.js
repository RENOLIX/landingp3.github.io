import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Publié sur https://renolix.github.io/landingp3.github.io/ : base relative, la page marche aussi sur un domaine perso.
export default defineConfig({
  base: './',
  plugins: [react()],
})
