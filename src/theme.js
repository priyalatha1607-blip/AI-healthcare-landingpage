import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1B5E5C',
      light: '#2E8B8B',
      dark: '#154A48',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF6B6B',
      light: '#FF8E8E',
      dark: '#CC5555',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F4F8F9',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A202C',
      secondary: '#4A5568',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, fontFamily: '"Poppins", sans-serif' },
    h2: { fontWeight: 700, fontFamily: '"Poppins", sans-serif' },
    h3: { fontWeight: 700, fontFamily: '"Poppins", sans-serif' },
    h4: { fontWeight: 600, fontFamily: '"Poppins", sans-serif' },
    h5: { fontWeight: 600, fontFamily: '"Poppins", sans-serif' },
    h6: { fontWeight: 600, fontFamily: '"Poppins", sans-serif' },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: {
    borderRadius: 12,
  },
})

export default theme
