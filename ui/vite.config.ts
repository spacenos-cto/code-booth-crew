import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Kiro Crew app UI: an ES module; React and the SDK come from the host's import map.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/App.tsx', formats: ['es'], fileName: () => 'index.mjs' },
    rollupOptions: { external: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'lucide-react', /^@kirocrew\/app-sdk/] },
  },
});
