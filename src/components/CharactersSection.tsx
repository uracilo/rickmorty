import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import { usePersonajes } from '../hooks/usePersonajes'
import CharacterList from './CharacterList'

function CharactersSection() {
  const { personajes, loading, error } = usePersonajes()

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress color="primary" />
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto' }}>
        Error: {error}
      </Alert>
    )
  }

  return <CharacterList personajes={personajes} />
}

export default CharactersSection
