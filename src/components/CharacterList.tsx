import Grid from '@mui/material/Grid'
import CharacterCard from './CharacterCard'
import type { Character } from '../types/character'

interface CharacterListProps {
  personajes: Character[]
}

function CharacterList({ personajes }: CharacterListProps) {
  return (
    <Grid container spacing={3}>
      {personajes.map((personaje) => (
        <Grid key={personaje.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <CharacterCard personaje={personaje} />
        </Grid>
      ))}
    </Grid>
  )
}

export default CharacterList
