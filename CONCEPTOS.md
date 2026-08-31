# Componentes, Hooks y Servicios en React + TypeScript

Guía para entender las piezas principales de este proyecto y cómo se conectan entre sí.

**Stack:** React 19 · TypeScript · Vite 8  
**Repositorio:** [uracilo/rickmorty](https://github.com/uracilo/rickmorty)  
**URL en producción:** `https://uracilo.github.io/rickmorty/`

**Documentación relacionada:** [README.md](./README.md) · [GITHUB_PAGES.md](./GITHUB_PAGES.md) · [PWA.md](./PWA.md)

---

## Visión general

```
App.tsx
  └── CharactersSection.tsx  (componente)
        └── usePersonajes()  (hook)
              └── obtenerPersonajes()  (servicio)
                    └── Rick and Morty API
        └── CharacterList.tsx  (componente)
              └── CharacterCard.tsx  (componente)
```

Cada capa tiene una responsabilidad clara:

| Capa | Pregunta que responde |
|---|---|
| **Tipo** | ¿Qué forma tienen los datos? |
| **Servicio** | ¿Cómo obtengo los datos? |
| **Hook** | ¿Cómo manejo el estado y los efectos? |
| **Componente** | ¿Qué se muestra en pantalla? |

---

## ¿Qué es un Tipo (Type)?

En TypeScript, un **tipo** define la forma de los datos: qué propiedades tiene un objeto y de qué tipo son.

### En este proyecto: `src/types/character.ts`

```ts
export interface Character {
  id: number
  name: string
  status: string
  species: string
  image: string
}

export interface CharacterApiResponse {
  results: Character[]
}
```

### ¿Para qué sirve?

- El editor te autocompleta propiedades (`personaje.name`, `personaje.image`, etc.)
- TypeScript avisa si escribes mal un nombre o pasas datos incorrectos
- Documenta qué devuelve la API sin leer la documentación externa

### ¿Cómo se usa?

```ts
import type { Character } from '../types/character'

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://...',
}
```

---

## ¿Qué es un Servicio?

Un **servicio** es un archivo con funciones puras que se encargan de **comunicarse con el exterior**: APIs, bases de datos, almacenamiento local, etc.

No sabe nada de React. No renderiza nada. Solo hace una tarea y devuelve datos tipados.

### En este proyecto: `src/services/rickMortyApi.ts`

```ts
import type { Character, CharacterApiResponse } from '../types/character'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function obtenerPersonajes(): Promise<Character[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('No se pudieron obtener los personajes')
  }

  const data: CharacterApiResponse = await response.json()
  return data.results
}
```

### ¿Cuándo usar un servicio?

- Cuando necesitas hacer un `fetch` a una API
- Cuando quieres centralizar la URL y la lógica de una petición
- Cuando la misma función se va a usar en varios lugares

### ¿Cómo se usa?

```ts
import { obtenerPersonajes } from '../services/rickMortyApi'

const personajes = await obtenerPersonajes()
// personajes es Character[]
```

### Analogía

El servicio es el **mensajero**: va a buscar la información y la trae de vuelta. No decide qué hacer con ella.

---

## ¿Qué es un Hook?

Un **hook** es una función especial de React (siempre empieza con `use`) que **encapsula lógica reutilizable**: estado, efectos secundarios, llamadas a servicios, etc.

Los hooks conectan los servicios con los componentes.

### En este proyecto: `src/hooks/usePersonajes.ts`

```ts
import { useEffect, useState } from 'react'
import { obtenerPersonajes } from '../services/rickMortyApi'
import type { Character } from '../types/character'

interface UsePersonajesResult {
  personajes: Character[]
  loading: boolean
  error: string | null
}

export function usePersonajes(): UsePersonajesResult {
  const [personajes, setPersonajes] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    obtenerPersonajes()
      .then(setPersonajes)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { personajes, loading, error }
}
```

### ¿Qué hace este hook?

1. Crea tres estados tipados: `Character[]`, `boolean`, `string | null`
2. Al montarse, llama al servicio `obtenerPersonajes()`
3. Actualiza el estado según el resultado
4. Devuelve un objeto con tipo `UsePersonajesResult`

### ¿Cuándo usar un hook?

- Cuando necesitas `useState` + `useEffect` juntos para una tarea
- Cuando la misma lógica de estado se repite en varios componentes
- Cuando quieres que un componente solo se preocupe de mostrar datos, no de obtenerlos

### ¿Cómo se usa?

```tsx
function CharactersSection() {
  const { personajes, loading, error } = usePersonajes()
  // TypeScript sabe que personajes es Character[]
}
```

### Analogía

El hook es el **cerebro**: recibe los datos del mensajero (servicio), los procesa, guarda el estado y le dice al componente qué mostrar.

---

## ¿Qué es un Componente?

Un **componente** es una pieza de la interfaz. Es una función que **devuelve JSX** (el HTML que ves en pantalla).

En TypeScript, las **props** se definen con una `interface`.

### En este proyecto hay cuatro componentes:

#### `CharacterCard.tsx` — el más pequeño

```tsx
import type { Character } from '../types/character'

interface CharacterCardProps {
  personaje: Character
}

function CharacterCard({ personaje }: CharacterCardProps) {
  return (
    <div className="card">
      <img src={personaje.image} alt={personaje.name} />
      <h3>{personaje.name}</h3>
      <p className="species">{personaje.species}</p>
      <p className="status">{personaje.status}</p>
    </div>
  )
}
```

**Uso:**
```tsx
<CharacterCard personaje={rick} />
```

Si pasas algo que no sea `Character`, TypeScript marca error.

---

#### `CharacterList.tsx` — lista de tarjetas

```tsx
import CharacterCard from './CharacterCard'
import type { Character } from '../types/character'

interface CharacterListProps {
  personajes: Character[]
}

function CharacterList({ personajes }: CharacterListProps) {
  return (
    <div className="cards-grid">
      {personajes.map((personaje) => (
        <CharacterCard key={personaje.id} personaje={personaje} />
      ))}
    </div>
  )
}
```

---

#### `CharactersSection.tsx` — sección completa

```tsx
import { usePersonajes } from '../hooks/usePersonajes'
import CharacterList from './CharacterList'

function CharactersSection() {
  const { personajes, loading, error } = usePersonajes()

  if (loading) return <p className="message">Cargando personajes...</p>
  if (error) return <p className="message error">Error: {error}</p>

  return <CharacterList personajes={personajes} />
}
```

---

#### `App.tsx` — el componente raíz

```tsx
function App() {
  return (
    <main id="main-container">
      <h1>Rick and Morty</h1>
      <CharactersSection />
    </main>
  )
}
```

### ¿Cuándo crear un componente?

- Cuando una parte de la UI se repite (como `CharacterCard`)
- Cuando una sección tiene su propia lógica visual
- Cuando quieres que un archivo no crezca demasiado

### Analogía

El componente es la **cara visible**: muestra la información al usuario. No sabe de dónde vienen los datos, solo los recibe y los pinta.

---

## Cómo fluyen los datos

```
1. App.tsx renderiza <CharactersSection />

2. CharactersSection llama usePersonajes()

3. usePersonajes() llama obtenerPersonajes() del servicio

4. El servicio hace fetch a la API y devuelve Character[]

5. usePersonajes() guarda los datos en el estado

6. CharactersSection recibe { personajes, loading, error }

7. Si loading → muestra "Cargando..."
   Si error   → muestra el error
   Si ok      → renderiza <CharacterList personajes={...} />

8. CharacterList hace .map() y renderiza un <CharacterCard /> por personaje

9. CharacterCard muestra la imagen, nombre, especie y estado
```

---

## Comparación con tu código vanilla original

| Vanilla JS | React + TypeScript en este proyecto |
|---|---|
| `obtenerPersonajes()` | **Servicio** → `rickMortyApi.ts` |
| Sin tipos | **Tipos** → `types/character.ts` |
| `useState` + `useEffect` + `.then()` | **Hook** → `usePersonajes.ts` |
| `pintarPersonajes()` + `innerHTML` | **Componentes** → `CharacterList` + `CharacterCard` |
| `document.getElementById(...)` | **Componente raíz** → `App.tsx` |

---

## Reglas rápidas

### Tipo
- Va en `src/types/`
- Define interfaces y tipos de datos
- Se importa con `import type { ... }`

### Servicio
- Va en `src/services/`
- Solo funciones, sin JSX
- No usa hooks de React
- Devuelve datos tipados (`Promise<Character[]>`)

### Hook
- Va en `src/hooks/`
- Siempre empieza con `use` (ej: `usePersonajes`)
- Solo se llama dentro de componentes u otros hooks
- Maneja estado y efectos con tipos genéricos (`useState<Character[]>`)

### Componente
- Va en `src/components/`
- Archivo `.tsx` (JSX + TypeScript)
- Devuelve JSX
- Define `interface` para sus props
- Puede usar hooks

---

## Estructura de carpetas

```
src/
├── App.tsx                         ← componente raíz
├── main.tsx                        ← punto de entrada
├── vite-env.d.ts                   ← tipos de Vite
├── types/
│   └── character.ts                ← tipos de datos
├── components/
│   ├── CharacterCard.tsx           ← componente (1 tarjeta)
│   ├── CharacterList.tsx           ← componente (grid)
│   └── CharactersSection.tsx       ← componente (sección)
├── hooks/
│   └── usePersonajes.ts            ← hook (estado + fetch)
└── services/
    └── rickMortyApi.ts             ← servicio (llamada a la API)
```

---

## Ejemplo: agregar búsqueda por nombre

**1. Servicio** — en `rickMortyApi.ts`:
```ts
export async function buscarPersonaje(nombre: string): Promise<Character[]> {
  const response = await fetch(`${API_URL}?name=${nombre}`)
  const data: CharacterApiResponse = await response.json()
  return data.results
}
```

**2. Hook** — crear `useBusqueda.ts`:
```ts
export function useBusqueda(termino: string) {
  const [resultados, setResultados] = useState<Character[]>([])
  // ... lógica con useEffect
  return { resultados, loading }
}
```

**3. Componente** — crear `SearchBar.tsx`:
```tsx
interface SearchBarProps {
  onBuscar: (termino: string) => void
}

function SearchBar({ onBuscar }: SearchBarProps) {
  return <input onChange={(e) => onBuscar(e.target.value)} />
}
```

Cada pieza en su lugar, con tipos claros y sin mezclar responsabilidades.
