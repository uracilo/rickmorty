import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#97ce4c',
    },
    background: {
      default: '#0f0f1a',
      paper: '#1a1a2e',
    },
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
})

export default theme
