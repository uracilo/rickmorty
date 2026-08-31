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

export default CharacterCard
