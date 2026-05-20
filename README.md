# Simpsons API App 🍩

Aplicación web construida con **Bun + Vite + React + Bulma** que consume la [The Simpsons API](https://thesimpsonsapi.com) para explorar el universo de Los Simpson.

## Stack

| Herramienta | Versión | Propósito |
|-------------|---------|-----------|
| [Bun](https://bun.sh) | 1.3.x | Runtime, package manager, bundler |
| [Vite](https://vitejs.dev) | 8.x | Dev server y build tool |
| [React](https://react.dev) | 19.x | UI framework |
| [Bulma](https://bulma.io) | 1.0.x | CSS framework responsive |
| [React Router](https://reactrouter.com) | 7.x | Routing SPA |

## Requisitos

- **Bun** >= 1.3 (no uses npm)

## Instalación

```bash
bun install
```

## Desarrollo

```bash
bun run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Build

```bash
bun run build
```

## API

La app consume la [The Simpsons API](https://thesimpsonsapi.com/#docs):

- **Base URL:** `https://thesimpsonsapi.com/api`
- **Autenticación:** No requiere
- **Paginación:** 20 items por página

### Endpoints

| Endpoint | Descripción |
|----------|-------------|
| `GET /characters` | Lista personajes (1,182) |
| `GET /characters/:id` | Personaje individual con relaciones |
| `GET /episodes` | Lista episodios (768) |
| `GET /episodes/:id` | Episodio individual |
| `GET /locations` | Lista locaciones (477) |
| `GET /locations/:id` | Locación individual |

### CDN de imágenes

```
https://cdn.thesimpsonsapi.com/500/character/{id}.webp
https://cdn.thesimpsonsapi.com/500/episode/{id}.webp
https://cdn.thesimpsonsapi.com/500/location/{id}.webp
```

## Estructura del proyecto

```
simpsons-api-app/
├── src/
│   ├── components/     # Componentes reutilizables (Navbar, Card, Pagination, etc.)
│   ├── pages/          # Páginas (Home, Characters, Episodes, Locations)
│   ├── services/       # API service layer
│   ├── hooks/          # Custom hooks
│   └── styles/         # Estilos adicionales / overrides de Bulma
├── public/
├── .atl/               # SDD artifacts
├── index.html
├── vite.config.js
└── package.json
```

## Features

- [ ] Catálogo de personajes con búsqueda y paginación
- [ ] Lista de episodios filtrable por temporada
- [ ] Mapa de locaciones de Springfield
- [ ] Detalle de cada personaje con frases célebres
- [ ] Diseño responsive con Bulma
- [ ] Lazy loading de imágenes vía CDN

## Licencia

MIT
