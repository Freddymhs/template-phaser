/// <reference types="vitest/config" />
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/tests/phaser.mock.ts', './src/tests/setup.ts'],
    css: true,
    exclude: ['**/node_modules/**', '**/dist/**', './e2e/**'],
  },
})
