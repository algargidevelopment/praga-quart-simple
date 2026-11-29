# Praga Quart — Web y carta

Sitio web de Praga Quart y carta digital, publicados desde un único proyecto:

- `/`: web del bar en HTML, CSS y JavaScript.
- `/menu/`: carta en React, TypeScript y Vite. Los productos, categorías y formatos se gestionan desde los CSV de `src/data`.

## Desarrollo local

```sh
npm ci
npm run dev
```

Para generar el build de producción:

```sh
npm run build
```

## Publicación en GitHub Pages

El workflow de `.github/workflows/deploy.yml` construye y publica el sitio automáticamente al subir cambios a `main`. En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions**.

El build detecta el nombre del repositorio en GitHub Actions y configura la ruta de recursos para el sitio de Pages. Los enlaces de la web y la carta respetan esa ruta base.
