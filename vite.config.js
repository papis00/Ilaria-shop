import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuration minimale : le plugin React gère JSX et le rechargement à chaud.
export default defineConfig({
  plugins: [react()],
});
