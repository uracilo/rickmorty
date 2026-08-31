# Rick and Morty — React + Vite

App que consume la [Rick and Morty API](https://rickandmortyapi.com/) y muestra personajes en tarjetas.

> **Publicar en internet:** consulta [GITHUB_PAGES.md](./GITHUB_PAGES.md) para los pasos de despliegue con GitHub Pages.
>
> **Convertir en PWA:** consulta [PWA.md](./PWA.md) para los pasos de Progressive Web App.

---

## Requisitos

Este proyecto usa **Vite 8** y **React 19**. Para que funcione necesitas:

| Herramienta | Versión mínima recomendada |
|---|---|
| **Node.js** | `20.19+` o `22.12+` (recomendado: **22 LTS** o superior) |
| **npm** | `10+` (viene incluido con Node.js) |

> Vite 8 es ESM-only y requiere Node.js 20.19+ o 22.12+ por soporte nativo de `require(esm)`.

---

## Paso 1: Instalar Node.js y npm

`npm` se instala automáticamente junto con Node.js. No hace falta instalarlo por separado.

### macOS

**Opción A — Instalador oficial (más simple)**

1. Entra a [https://nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (22.x o superior)
3. Ejecuta el instalador y sigue los pasos
4. Reinicia la terminal

**Opción B — Con Homebrew**

```bash
brew install node@22
```

**Opción C — Con nvm (recomendado si manejas varios proyectos)**

```bash
# Instalar nvm (si no lo tienes)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# Reinicia la terminal y luego:
nvm install 22
nvm use 22
```

### Windows

1. Entra a [https://nodejs.org](https://nodejs.org)
2. Descarga la versión **LTS** (22.x)
3. Ejecuta el instalador (marca la opción "Add to PATH")
4. Reinicia PowerShell o CMD

### Linux (Ubuntu/Debian)

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## Paso 2: Verificar la instalación

Abre una terminal y ejecuta:

```bash
node -v    # Debe mostrar v20.19+ o v22.12+ (ej: v22.12.0)
npm -v     # Debe mostrar 10+ (ej: 10.9.0 o 11.x)
```

Si alguno no se reconoce, cierra y vuelve a abrir la terminal, o reinicia el equipo.

---

## Paso 3: Crear el proyecto desde cero

Si quieres replicar este proyecto en otra carpeta:

```bash
# 1. Crear carpeta e inicializar proyecto React con Vite
npm create vite@latest rickmorty -- --template react

# 2. Entrar a la carpeta
cd rickmorty

# 3. Instalar dependencias
npm install
```

Esto genera la estructura base:

```
rickmorty/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx        # Punto de entrada de React
    ├── App.jsx         # Componente principal
    ├── App.css         # Estilos del componente
    └── index.css       # Estilos globales
```

---

## Paso 4: Agregar los componentes de Rick and Morty

Crea la carpeta de componentes:

```bash
mkdir src/components
```

### `src/components/CharacterCard.jsx`

```jsx
function CharacterCard({ personaje }) {
  return (
    <div className="card">
      <img src={personaje.image} alt={personaje.name} />
      <h3>{personaje.name}</h3>
      <p className="species">{personaje.species}</p>
      <p className="status">{personaje.status}</p>
    </div>
  )
}

export default CharacterCard
```

### `src/App.jsx`

```jsx
import { useEffect, useState } from 'react'
import CharacterCard from './components/CharacterCard'
import './App.css'

async function obtenerPersonajes() {
  const response = await fetch('https://rickandmortyapi.com/api/character')
  const data = await response.json()
  return data.results
}

function App() {
  const [personajes, setPersonajes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    obtenerPersonajes()
      .then((results) => {
        setPersonajes(results)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="message">Cargando personajes...</p>
  if (error) return <p className="message error">Error: {error}</p>

  return (
    <main id="main-container">
      <h1>Rick and Morty</h1>
      <div className="cards-grid">
        {personajes.map((personaje) => (
          <CharacterCard key={personaje.id} personaje={personaje} />
        ))}
      </div>
    </main>
  )
}

export default App
```

Agrega los estilos en `src/App.css` e `src/index.css` según el diseño que prefieras.

---

## Paso 5: Ejecutar el proyecto

```bash
# Modo desarrollo (con recarga automática)
npm run dev
```

Abre en el navegador la URL que aparece en la terminal, normalmente:

```
http://localhost:5173
```

### Otros comandos útiles

```bash
npm run build    # Genera la versión de producción en /dist
npm run preview  # Previsualiza el build de producción
npm run lint     # Revisa el código con Oxlint
```

---

## Dependencias del proyecto

| Paquete | Versión |
|---|---|
| react | ^19.2.8 |
| react-dom | ^19.2.8 |
| vite | ^8.2.2 |
| @vitejs/plugin-react | ^6.1.0 |

---

## Solución de problemas

**`node: command not found`**
Node.js no está instalado o no está en el PATH. Reinstala Node.js y reinicia la terminal.

**`You are using Node.js X. Vite requires Node.js version 20.19+ or 22.12+`**
Tu versión de Node es muy antigua. Actualiza a Node 22 LTS desde [nodejs.org](https://nodejs.org) o con `nvm install 22`.

**Error al hacer `npm install`**
Borra `node_modules` y el lockfile, e instala de nuevo:

```bash
rm -rf node_modules package-lock.json
npm install
```

**Puerto 5173 ocupado**
Vite usará el siguiente puerto disponible automáticamente, o puedes especificar uno:

```bash
npm run dev -- --port 3000
```
