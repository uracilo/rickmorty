import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import type { Character } from '../types/character'

interface CharacterCardProps {
  personaje: Character
}

const statusColor: Record<string, 'success' | 'error' | 'default'> = {
  Alive: 'success',
  Dead: 'error',
  unknown: 'default',
}

function CharacterCard({ personaje }: CharacterCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardMedia
        component="img"
        height="220"
        image={personaje.image}
        alt={personaje.name}
      />
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom noWrap>
          {personaje.name}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={personaje.species} size="small" color="primary" variant="outlined" />
          <Chip
            label={personaje.status}
            size="small"
            color={statusColor[personaje.status] ?? 'default'}
          />
        </Stack>
      </CardContent>
    </Card>
  )
}

export default CharacterCard
