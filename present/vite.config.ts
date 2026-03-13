import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react( )],
  root: 'client', // Указываем, что корень клиентской части в папке 'client'
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
    },
  },
  build: {
    outDir: '../dist', // Собирать проект в папку dist в корне
    emptyOutDir: true,
  }
})
