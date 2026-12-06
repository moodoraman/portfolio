// @ts-check
import { defineConfig } from 'astro/config';

// La web se publica en https://moodoraman.github.io/portfolio/
// Si algún día usas un dominio propio: cambia `site` y borra `base`.
export default defineConfig({
  site: 'https://moodoraman.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
});
