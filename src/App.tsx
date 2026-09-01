import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import CharactersSection from './components/CharactersSection'

function App() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h3"
        component="h1"
        align="center"
        color="primary"
        gutterBottom
        sx={{ mb: 4 }}
      >
        Rick and Morty
      </Typography>
      <Box component="main">
        <CharactersSection />
      </Box>
    </Container>
  )
}

export default App
