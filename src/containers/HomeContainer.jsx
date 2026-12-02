import {
  Avatar,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

const integrantes = [
  {
    nombre: 'Esteban Galdames',
    rol: '202329804-2',
    correo: 'egaldames@usm.cl',
  },
  {
    nombre: 'Fernando Neira',
    rol: 'FEÑAA FALTA TU ROOOL',
    correo: 'fneirab@usm.cl',
  },
]

function HomeContainer() {
  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-12">
          <Typography variant="h4" component="h1" gutterBottom>
            Sismos Chile
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Aplicación para consultar los últimos sismos publicados por la API
            pública de Gael Cloud.
          </Typography>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                La aplicación
              </Typography>

              <Typography variant="body2">
                SPA desarrollada con React, Material UI y Bootstrap. Consume los
                datos a través de un BFF propio.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 col-md-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                API utilizada
              </Typography>

              <Typography variant="body2" sx={{ mb: 1 }}>
                Gael Cloud, datos públicos de sismos en Chile.
              </Typography>

              <Typography variant="body2" color="text.secondary">
                https://api.gael.cloud/general/public/sismos
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 col-md-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Función del BFF
              </Typography>

              <Typography variant="body2">
                Recibe los datos de la API, los transforma a un formato simple
                para la interfaz y entrega una respuesta controlada si la API
                falla.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12">
          <Typography variant="h5" component="h2" gutterBottom>
            Integrantes
          </Typography>
        </div>

        {integrantes.map((integrante) => (
          <div className="col-12 col-md-6" key={integrante.correo}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent className="d-flex align-items-center gap-3">
                <Avatar>{integrante.nombre.charAt(0)}</Avatar>

                <div>
                  <Typography variant="subtitle1">
                    {integrante.nombre}
                  </Typography>

                  <Chip
                    label={`Rol USM: ${integrante.rol}`}
                    size="small"
                    sx={{ my: 1 }}
                  />

                  <Typography variant="body2" color="text.secondary">
                    {integrante.correo}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <Button variant="contained" component={RouterLink} to="/implementacion">
        Ver sismos
      </Button>
    </div>
  )
}

export default HomeContainer
