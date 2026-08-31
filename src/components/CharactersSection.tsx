import { usePersonajes } from '../hooks/usePersonajes'
import CharacterList from './CharacterList'

function CharactersSection() {
  const { personajes, loading, error } = usePersonajes()

  if (loading) return <p className="message">Cargando personajes...</p>
  if (error) return <p className="message error">Error: {error}</p>

  return <CharacterList personajes={personajes} />
}

export default CharactersSection
