import {
  Alert,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'

const coloresClasificacion = {
  Leve: 'success',
  Moderado: 'warning',
  Fuerte: 'error',
}

function SismoTable({
  sismos,
  cargando,
  error,
  fallback,
  ultimaConsulta,
  onRefresh,
}) {
  return (
    <div className="row">
      <div className="col-12">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <Typography variant="h6">Listado de sismos</Typography>

          <div className="d-flex align-items-center gap-2">
            <Typography variant="body2" color="text.secondary">
              Última consulta exitosa:{' '}
              {ultimaConsulta
                ? dayjs(ultimaConsulta).format('DD-MM-YYYY HH:mm')
                : '—'}
            </Typography>

            <Button
              variant="contained"
              onClick={onRefresh}
              disabled={cargando}
            >
              Actualizar
            </Button>

            {cargando && <CircularProgress size={20} />}
          </div>
        </div>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {fallback && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            La API externa no está disponible en este momento.
          </Alert>
        )}

        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Fecha</TableCell>
                <TableCell>Hora</TableCell>
                <TableCell>Magnitud</TableCell>
                <TableCell>Profundidad (km)</TableCell>
                <TableCell>Ubicación</TableCell>
                <TableCell>Clasificación</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {cargando && sismos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <CircularProgress size={28} sx={{ my: 2 }} />
                    <Typography variant="body2">Cargando sismos...</Typography>
                  </TableCell>
                </TableRow>
              ) : sismos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No hay sismos para mostrar.
                  </TableCell>
                </TableRow>
              ) : (
                sismos.map((sismo, indice) => (
                  <TableRow key={`${sismo.fecha}-${sismo.hora}-${indice}`}>
                    <TableCell>{sismo.fecha || '—'}</TableCell>
                    <TableCell>{sismo.hora || '—'}</TableCell>
                    <TableCell>
                      {sismo.magnitud != null
                        ? sismo.magnitud.toFixed(1)
                        : '—'}
                    </TableCell>
                    <TableCell>
                      {sismo.profundidad != null ? sismo.profundidad : '—'}
                    </TableCell>
                    <TableCell>{sismo.ubicacion || '—'}</TableCell>
                    <TableCell>
                      {sismo.clasificacion ? (
                        <Chip
                          label={sismo.clasificacion}
                          color={
                            coloresClasificacion[sismo.clasificacion] ||
                            'default'
                          }
                          size="small"
                        />
                      ) : (
                        '—'
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  )
}

export default SismoTable
