// vite.config.js
import { defineConfig } from 'vite';
import stylelint from 'vite-plugin-stylelint';

export default defineConfig({
  plugins: [
    // ...otros plugins que tengas (tailwind, etc.)
    stylelint({
        include: ['src/**/*.css'],
        fix: false, // Puedes poner true si quieres que corrija pequeños fallos automáticamente
    }),
  ],
});