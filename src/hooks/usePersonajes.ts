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
