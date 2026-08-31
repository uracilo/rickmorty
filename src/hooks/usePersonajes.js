import { useEffect, useState } from 'react'
import { obtenerPersonajes } from '../services/rickMortyApi'

export function usePersonajes() {
  const [personajes, setPersonajes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    obtenerPersonajes()
      .then(setPersonajes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { personajes, loading, error }
}
