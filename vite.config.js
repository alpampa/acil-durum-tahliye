import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages alt dizin yayını (https://alpampa.github.io/acil-durum-tahliye/)
// Yerel geliştirme için '/' yeterlidir; deploy öncesi build bu ayarla yapılır.
export default defineConfig({
  base: '/acil-durum-tahliye/',
  plugins: [react()],
});
