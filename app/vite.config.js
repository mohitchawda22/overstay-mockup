import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built folder can be hosted at any path.
export default defineConfig({ base: './', plugins: [react()], server: { port: 5190 } });
