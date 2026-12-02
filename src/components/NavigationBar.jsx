import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

function NavigationBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Sismos Chile
        </Typography>

        <Button color="inherit" component={RouterLink} to="/">
          Inicio
        </Button>

        <Button color="inherit" component={RouterLink} to="/implementacion">
          Sismos
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default NavigationBar
