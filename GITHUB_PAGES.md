# Publicar en GitHub Pages

Guía paso a paso para publicar este proyecto de **React + TypeScript + Vite** en GitHub Pages usando la cuenta **uracilo**.

**Repositorio:** [uracilo/rickmorty](https://github.com/uracilo/rickmorty)  
**URL final:** `https://uracilo.github.io/rickmorty/`

**Documentación relacionada:** [README.md](./README.md) · [CONCEPTOS.md](./CONCEPTOS.md) · [PWA.md](./PWA.md)

---

## Requisitos previos

- Tener el proyecto en GitHub (repositorio `uracilo/rickmorty`)
- Node.js `20.19+` o `22.12+` instalado localmente (solo para probar el build)
- TypeScript incluido en el proyecto (`npm run build` valida tipos con `tsc -b`)
- Cuenta de GitHub con acceso al repositorio

---

## Paso 1: Subir el código a GitHub

Si aún no tienes el repositorio en GitHub:

```bash
git init -b main
git add -A
git commit -m "Initial commit: Rick and Morty app"
gh repo create uracilo/rickmorty --public --source=. --remote=origin --push
```

Si el repositorio ya existe:

```bash
git add -A
git commit -m "Actualizar proyecto"
git push origin main
```

---

## Paso 2: Activar GitHub Pages

1. Ve al repositorio: [https://github.com/uracilo/rickmorty](https://github.com/uracilo/rickmorty)
2. Haz clic en **Settings** (Configuración)
3. En el menú lateral, entra a **Pages**
4. En **Build and deployment** → **Source**, selecciona:
   - **GitHub Actions**

> No uses "Deploy from a branch". Este proyecto usa un workflow de GitHub Actions que construye la app y la publica automáticamente.

---

## Paso 3: Desplegar automáticamente

El archivo `.github/workflows/deploy.yml` ya está configurado. Cada vez que hagas `push` a la rama `main`, GitHub:

1. Instala las dependencias (`npm ci`)
2. Valida TypeScript y construye el proyecto (`npm run build` → `tsc -b && vite build`)
3. Publica la carpeta `dist` en GitHub Pages

Para ver el progreso del despliegue:

1. Ve a la pestaña **Actions** del repositorio
2. Abre el workflow **Deploy to GitHub Pages**
3. Espera a que aparezca el check verde ✓

También puedes lanzar el despliegue manualmente desde **Actions** → **Deploy to GitHub Pages** → **Run workflow**.

---

## Paso 4: Ver tu sitio publicado

Una vez completado el workflow (1–2 minutos), tu app estará en:

```
https://uracilo.github.io/rickmorty/
```

Si no carga de inmediato, espera unos minutos y recarga. GitHub Pages puede tardar un poco en propagar los cambios.

---

## Configuración importante de Vite

Para que los assets (JS, CSS, imágenes) carguen correctamente en GitHub Pages, el proyecto tiene configurado el `base` en `vite.config.ts`:

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/rickmorty/', // debe coincidir con el nombre del repositorio
  plugins: [react()],
})
```

Si cambias el nombre del repositorio, actualiza también este valor. Por ejemplo, si el repo se llama `mi-app`, el base sería `/mi-app/` y la URL sería `https://uracilo.github.io/mi-app/`.

---

## Probar el build localmente antes de publicar

Simula cómo se verá en GitHub Pages:

```bash
npm run build
npm run preview
```

Abre la URL que muestra `preview` (normalmente `http://localhost:4173/rickmorty/`).

---

## Actualizar el sitio publicado

Cada cambio que subas a `main` vuelve a desplegar automáticamente:

```bash
git add -A
git commit -m "Descripción del cambio"
git push origin main
```

Ve a **Actions** para confirmar que el despliegue terminó correctamente.

---

## Solución de problemas

**Página en blanco o sin estilos**
- Verifica que `base: '/rickmorty/'` en `vite.config.ts` coincida con el nombre del repositorio
- Revisa la consola del navegador (F12) por errores 404 en assets

**Workflow falla en GitHub Actions**
- Entra a **Actions** y abre el job fallido para ver el error
- Si falla en `tsc -b`, hay errores de TypeScript que debes corregir antes de desplegar
- Asegúrate de que **Pages** esté configurado con source **GitHub Actions**

**Error de permisos en el workflow**
- En **Settings** → **Actions** → **General**, verifica que "Workflow permissions" permita lectura y escritura

**404 al recargar una ruta**
- Esta app es una SPA de una sola página; no hay rutas adicionales, así que no debería ocurrir. Si agregas React Router más adelante, necesitarás un archivo `404.html` o configuración extra.

---

## Resumen rápido

| Paso | Acción |
|---|---|
| 1 | Subir código a `uracilo/rickmorty` |
| 2 | Settings → Pages → Source: **GitHub Actions** |
| 3 | Push a `main` (o ejecutar workflow manual) |
| 4 | Abrir `https://uracilo.github.io/rickmorty/` |
