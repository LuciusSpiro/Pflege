import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages hostet Projekt-Seiten unter /<repo-name>/, daher der Base-Pfad
// nur beim Production-Build – im Dev-Server soll weiterhin "/" gelten.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Pflege/' : '/',
  plugins: [react()],
}))
