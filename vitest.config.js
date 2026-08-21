import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

/** Configure browser-like component tests with React JSX support. */
export default defineConfig({ plugins: [react()], test: { environment: 'jsdom', setupFiles: ['./src/test/setup.js'], globals: true } });
