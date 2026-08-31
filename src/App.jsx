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
