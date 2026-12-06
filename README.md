# Portfolio · José Miguel

Web: https://moodoraman.github.io/portfolio/
Panel de edición: https://moodoraman.github.io/portfolio/admin/

Hecho con [Astro](https://astro.build) y [Sveltia CMS](https://sveltiacms.app). Se publica gratis en GitHub Pages: cada cambio en `main` (también los que guardas desde el panel) se publica solo en 1 o 2 minutos (pestaña **Actions**).

## Editar desde el panel

1. Abre `/portfolio/admin/` y pulsa **Sign In Using Access Token**.
2. La primera vez, el propio diálogo enlaza a GitHub para crear el token. Si lo creas a mano: *fine-grained token* con acceso solo al repo `portfolio` y permiso **Contents: Read and write**.
3. El token se guarda en ese navegador; no tendrás que volver a ponerlo.

En el panel tienes:
- **Proyectos**: añadir, editar, ordenar (campo *Orden*, menor sale antes) u ocultar. La captura se optimiza sola a WebP.
- **Textos de la web**: titular, presentación, sobre mí, stack, trayectoria, formación, contacto, LinkedIn y CV.

## Dónde está cada cosa

- `src/content/proyectos/<proyecto>/index.md` + `captura.jpg`: cada proyecto.
- `src/data/*.json`: textos de cada sección (portada, perfil, proyectos, trayectoria, contacto, general).
- `src/assets/`: fotos de portada y perfil (se cambian desde el panel).
- `src/styles/global.css`: diseño (colores y tipografía en las variables del principio: tonos oscuros, dorado, Playfair Display y Lato).
- `public/files/`: CV en PDF y otros archivos descargables.

## Trabajar en local (opcional)

```bash
npm install
npm run dev     # http://localhost:4321/portfolio/
```

## Dominio propio (opcional)

Añade `public/CNAME` con el dominio, cambia `site` en `astro.config.mjs` y borra `base`.
