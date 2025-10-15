import React, { useState } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { CssBaseline, Typography } from '@mui/material'
import styled from '@emotion/styled'

const ToggleButton = styled('button')(({ theme }) => ({
  padding: '10px 20px',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',

  backgroundColor: theme.palette.primary.main,
  color: theme.palette.getContrastText(theme.palette.primary.main),

  transition: 'background-color 0.3s ease',

  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
}))

function App() {
  const [mode, setMode] = useState('light')

  const lightTheme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#1976d2',
        dark: '#115293',
      },
      background: {
        default: '#f5f5f5',
        paper: '#ffffff',
      },
    },
  })

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: '#90caf9',
        dark: '#42a5f5',
      },
      background: {
        default: '#121212',
        paper: '#1e1e1e',
      },
    },
  })

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const currentTheme = mode === 'light' ? lightTheme : darkTheme

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          gap: '20px',
        }}
      >
        <Typography variant="h4">
          {mode === 'light' ? 'Light Mode' : 'Dark Mode'}
        </Typography>

        <ToggleButton onClick={toggleTheme}>Toggle Mode</ToggleButton>
      </div>
    </ThemeProvider>
  )
}

export default App
