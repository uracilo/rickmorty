import CharacterCard from './CharacterCard'

function CharacterList({ personajes }) {
  return (
    <div className="cards-grid">
      {personajes.map((personaje) => (
        <CharacterCard key={personaje.id} personaje={personaje} />
      ))}
    </div>
  )
}

export default CharacterList
