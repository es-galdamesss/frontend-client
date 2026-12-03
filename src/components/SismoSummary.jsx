import { Card, CardContent, Typography } from '@mui/material'

function SismoSummary({ ultimo, maximo, promedio, cantidad }) {
  return (
    <div className="row g-3 mb-4">
      <div className="col-12 md:col-4">
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Último sismo
            </Typography>

            <Typography variant="h5">
              {ultimo?.magnitud != null ? ultimo.magnitud.toFixed(1) : '—'}
            </Typography>

            <Typography variant="body2">
              {ultimo?.ubicacion || 'Sin datos'}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {ultimo?.hora || '—'}
            </Typography>
          </CardContent>
        </Card>
      </div>

      <div className="col-12 md:col-4">
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Magnitud máxima
            </Typography>

            <Typography variant="h5">
              {maximo?.magnitud != null ? maximo.magnitud.toFixed(1) : '—'}
            </Typography>

            <Typography variant="body2">
              {maximo?.ubicacion || 'Sin datos'}
            </Typography>
          </CardContent>
        </Card>
      </div>

      <div className="col-12 md:col-4">
        <Card variant="outlined" sx={{ height: '100%' }}>
          <CardContent>
            <Typography color="text.secondary" gutterBottom>
              Magnitud promedio
            </Typography>

            <Typography variant="h5">{promedio ?? '—'}</Typography>

            <Typography variant="body2" color="text.secondary">
              {cantidad > 0
                ? `${cantidad} eventos analizados`
                : 'Sin datos suficientes'}
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default SismoSummary
