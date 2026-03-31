# Brian Exequiel — Sitio de marca personal

Sitio web migrado a **Astro** desde HTML estático.

## Estructura del proyecto

```
brian-exequiel/
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro        ← HTML base, fuentes, reveal script
│   ├── components/
│   │   ├── Nav.astro               ← Navbar del index
│   │   └── NavBook.astro           ← Navbar de páginas de libros (con botón volver)
│   ├── data/
│   │   └── books.ts                ← Datos de los 6 libros (TypeScript)
│   ├── pages/
│   │   ├── index.astro             ← Landing page principal
│   │   └── habitos-atomicos.astro  ← Resumen completo de Hábitos Atómicos
│   └── styles/
│       └── global.css              ← Variables CSS globales y estilos base
├── public/                         ← Archivos estáticos (imágenes, favicon, etc.)
├── astro.config.mjs
└── package.json
```

## Cómo levantar el proyecto

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

El sitio corre en `http://localhost:4321` por defecto.

## Agregar nuevas páginas de libros

1. Agregar el libro en `src/data/books.ts` con `slug: "nombre-del-libro"`
2. Crear `src/pages/nombre-del-libro.astro` usando `NavBook` y `BaseLayout`
3. El link desde la tarjeta se genera automáticamente en `index.astro`

## Notas

- Los datos de libros están centralizados en `src/data/books.ts`
- Los libros con `slug: null` abren el modal en la landing
- Los libros con `slug: "nombre"` linkean a su página dedicada
- Año del copyright actualizado a 2026
