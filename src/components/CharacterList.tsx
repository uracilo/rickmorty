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

export default CharacterList
