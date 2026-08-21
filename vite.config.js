import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Configure Vite for the browser-only React application. */
export default defineConfig({ plugins: [react()] });
