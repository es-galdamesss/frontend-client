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
    rol: '202329829-8',
    correo: 'fneirab@usm.cl',
  },
]

const pasos = [
  {
    numero: '1',
    titulo: 'Gael Cloud publica los registros',
    descripcion:
      'La API entrega el listado original con fecha, hora, magnitud, profundidad y referencia geográfica.',
  },
  {
    numero: '2',
    titulo: 'El BFF los valida y transforma',
    descripcion:
      'El servicio ordena los eventos, adapta los datos y clasifica la magnitud.',
  },
  {
    numero: '3',
    titulo: 'React los muestra',
    descripcion:
      'El Provider comparte el listado y la vista Sismos lo presenta en Cards y tabla.',
  },
]

const secciones = [
  {
    titulo: 'Resumen',
    texto:
      'Tres Cards: último sismo, magnitud máxima y promedio del listado.',
  },
  {
    titulo: 'Tabla',
    texto:
      'Fecha, hora, magnitud, profundidad, ubicación y clasificación de cada evento.',
  },
  {
    titulo: 'Clasificación',
    texto:
      'Chips Leve (<4.0), Moderado (4.0–5.5) y Fuerte (>5.5). Es una convención visual, no una escala oficial de riesgo.',
  },
  {
    titulo: 'Actualización',
    texto:
      'Botón Actualizar, indicador de carga, aviso de error y hora de la última consulta exitosa.',
  },
]

function SectionTitle({ children }) {
  return (
    <Typography
      variant="h5"
      component="h2"
      sx={{
        borderLeft: '3px solid',
        borderColor: 'primary.main',
        fontWeight: 600,
        mb: 1.5,
        pl: 1.5,
      }}
    >
      {children}
    </Typography>
  )
}

function HomeContainer() {
  return (
    <div className="container py-4">
      <div className="row mb-3">
        <div className="col-12">
          <Typography
            variant="h4"
            component="h1"
            sx={{ fontWeight: 600, mb: 1 }}
          >
            Sismos Chile
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Aplicación web para consultar y visualizar los últimos registros
            sísmicos publicados por la API pública de Gael Cloud. Presenta la
            fecha, hora, magnitud, profundidad y ubicación de cada evento de
            forma ordenada.
          </Typography>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 md:col-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                La aplicación
              </Typography>

              <Typography variant="body2">
                SPA con React 19, Vite y Material UI. Bootstrap aporta la grilla
                responsiva, React Router la navegación entre Inicio y Sismos, y
                un Provider comparte el listado y los estados de la vista.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 md:col-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                La API
              </Typography>

              <Typography variant="body2">
                Gael Cloud entrega registros públicos de sismos en Chile: fecha
                y hora, magnitud, profundidad y referencia geográfica. No
                requiere autenticación y el listado puede variar entre
                consultas.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 md:col-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                El BFF
              </Typography>

              <Typography variant="body2">
                NestJS, TypeScript y Axios. Transforma la respuesta original a un
                formato simple, ordena los eventos, clasifica la magnitud y
                controla errores o timeout. El frontend solo consume GET
                /api/sismos; no conoce la estructura original.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 lg:col-5 d-flex flex-column">
          <SectionTitle>¿Cómo llegan los datos?</SectionTitle>

          <Card variant="outlined" sx={{ flexGrow: 1 }}>
            <CardContent>
              <div className="row g-3">
                {pasos.map((paso) => (
                  <div className="col-12" key={paso.numero}>
                    <div className="d-flex align-items-start gap-2">
                      <Chip
                        label={paso.numero}
                        color="primary"
                        size="small"
                      />

                      <div>
                        <Typography variant="subtitle2" gutterBottom>
                          {paso.titulo}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          {paso.descripcion}
                        </Typography>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Si la API falla, el BFF entrega una respuesta vacía controlada
                para que la interfaz muestre un aviso sin romperse.
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="col-12 lg:col-7 d-flex flex-column">
          <SectionTitle>¿Qué encontrarás en Sismos?</SectionTitle>

          <Card variant="outlined" sx={{ flexGrow: 1 }}>
            <CardContent>
              <div className="row g-3">
                {secciones.map((seccion) => (
                  <div className="col-12 sm:col-6" key={seccion.titulo}>
                    <Typography variant="subtitle2" gutterBottom>
                      {seccion.titulo}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {seccion.texto}
                    </Typography>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mb-4">
        <SectionTitle>Integrantes</SectionTitle>

        <div className="row g-3">
          {integrantes.map((integrante) => (
            <div className="col-12 md:col-6" key={integrante.correo}>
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
      </div>

      <Button variant="contained" component={RouterLink} to="/implementacion">
        Ver sismos
      </Button>
    </div>
  )
}

export default HomeContainer
