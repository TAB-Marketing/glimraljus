import { defineConfig } from 'astro/config';

// Behåller exakt samma URL-struktur som nuvarande WordPress-sajt
// (med avslutande snedstreck) så att Google-rankning och inlänkar följer med.
export default defineConfig({
  site: 'https://glimraljus.se',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
