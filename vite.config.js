import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Firebase Hosting publishes this folder (see firebase.json)
  build: { outDir: 'build' },
});
