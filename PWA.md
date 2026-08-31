# Convertir la app en PWA

Guía paso a paso para transformar este proyecto **React + TypeScript + Vite** en una **Progressive Web App (PWA)** instalable y con soporte offline.

**Repositorio:** [uracilo/rickmorty](https://github.com/uracilo/rickmorty)  
**URL en producción:** `https://uracilo.github.io/rickmorty/`

**Documentación relacionada:** [README.md](./README.md) · [CONCEPTOS.md](./CONCEPTOS.md) · [GITHUB_PAGES.md](./GITHUB_PAGES.md)

---

## Requisitos previos

- Proyecto funcionando localmente (`npm run dev`)
- Node.js `20.19+` o `22.12+`
- App desplegada con **HTTPS** (GitHub Pages ya lo cumple)

---

## Paso 1: Instalar el plugin

```bash
npm install -D vite-plugin-pwa
```

---

## Paso 2: Configurar `vite.config.ts`

Importa y agrega el plugin `VitePWA` con la configuración básica:

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/rickmorty/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Rick and Morty',
        short_name: 'RickMorty',
        description: 'Personajes de Rick and Morty',
        theme_color: '#97ce4c',
        background_color: '#0f0f1a',
        display: 'standalone',
        start_url: '/rickmorty/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
      },
    }),
  ],
})
```

---

## Paso 3: Crear los iconos

Genera y coloca en la carpeta `public/`:

| Archivo | Tamaño | Uso |
|---|---|---|
| `pwa-192x192.png` | 192×192 | Icono Android / manifest |
| `pwa-512x512.png` | 512×512 | Icono Android / splash |
| `apple-touch-icon.png` | 180×180 | Icono iOS (opcional) |

Puedes usar herramientas como [RealFaviconGenerator](https://realfavicongenerator.net/) o [PWA Asset Generator](https://github.com/nickvdyck/pwa-asset-generator).

---

## Paso 4: Registrar el Service Worker

En `src/main.tsx`, registra el service worker al inicio del archivo:

```tsx
import { registerSW } from 'virtual:pwa-register'

registerSW({ immediate: true })
```

> Si TypeScript marca error en `virtual:pwa-register`, agrega en `src/vite-env.d.ts`:
> ```ts
> /// <reference types="vite/client" />
> /// <reference types="vite-plugin-pwa/client" />
> ```

---

## Paso 5: Agregar meta tags en `index.html`

Dentro de `<head>`:

```html
<meta name="theme-color" content="#97ce4c" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<link rel="apple-touch-icon" href="/rickmorty/apple-touch-icon.png" />
```

---

## Paso 6: Configurar caché offline (Workbox)

En la opción `workbox` del plugin puedes definir qué cachear:

```js
workbox: {
  globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/rickandmortyapi\.com\/.*/i,
      handler: 'NetworkFirst',
      options: {
        cacheName: 'rickmorty-api',
        expiration: {
          maxEntries: 50,
          maxAgeSeconds: 60 * 60 * 24, // 1 día
        },
      },
    },
  ],
},
```

Esto guarda en caché las respuestas de la API para consultarlas offline.

---

## Paso 7: Probar en local

```bash
npm run build
npm run preview
```

Abre la URL de preview y verifica en Chrome DevTools:

1. **Application → Manifest** — nombre, iconos y colores correctos
2. **Application → Service Workers** — service worker activo
3. **Lighthouse → Progressive Web App** — auditoría PWA

---

## Paso 8: Verificar instalabilidad

- En Chrome/Edge debe aparecer el icono de **Instalar app** en la barra de direcciones
- En móvil (Android): menú → "Agregar a pantalla de inicio"
- En iOS (Safari): botón compartir → "Agregar a pantalla de inicio"

---

## Paso 9: Desplegar con HTTPS

Las PWA requieren HTTPS en producción. Si usas GitHub Pages, ya está cubierto:

```bash
git add -A
git commit -m "Add PWA support"
git push origin main
```

Consulta [GITHUB_PAGES.md](./GITHUB_PAGES.md) para más detalles del despliegue.

---

## Paso 10: Validar en producción

1. Abre `https://uracilo.github.io/rickmorty/`
2. Ejecuta Lighthouse en modo PWA
3. Corrige cualquier error que reporte (iconos faltantes, HTTPS, service worker, etc.)

---

## Paso 11 (opcional): Pantalla offline

Crea un fallback para cuando no haya conexión. En la config de Workbox:

```js
workbox: {
  navigateFallback: '/rickmorty/index.html',
  navigateFallbackDenylist: [/^\/rickmorty\/api/],
},
```

O agrega una página `offline.html` en `public/` y configúrala como fallback.

---

## Resumen rápido

| Paso | Acción |
|---|---|
| 1 | `npm install -D vite-plugin-pwa` |
| 2 | Configurar `VitePWA` en `vite.config.ts` |
| 3 | Crear iconos en `public/` |
| 4 | Registrar service worker en `main.tsx` |
| 5 | Agregar meta tags en `index.html` |
| 6 | Configurar caché con Workbox |
| 7 | Probar con `npm run build && npm run preview` |
| 8 | Verificar botón "Instalar app" |
| 9 | Desplegar a GitHub Pages (HTTPS) |
| 10 | Validar con Lighthouse en producción |
| 11 | (Opcional) Pantalla offline |
