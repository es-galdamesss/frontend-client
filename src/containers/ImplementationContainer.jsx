import { useContext } from 'react'
import { Typography } from '@mui/material'

import SismoSummary from '../components/SismoSummary'
import SismoTable from '../components/SismoTable'
import { SismosContext } from '../context/SismosContext'

function ImplementationContainer() {
  const {
    sismos,
    cargando,
    error,
    fallback,
    ultimaConsulta,
    getSismos,
  } = useContext(SismosContext)

  const sismosConMagnitud = sismos.filter(
    (sismo) => sismo.magnitud != null,
  )
  const ultimo = sismos[0] || null
  const maximo = sismosConMagnitud.length
    ? sismosConMagnitud.reduce((mayor, sismo) =>
        sismo.magnitud > mayor.magnitud ? sismo : mayor
      )
    : null
  const promedio = sismosConMagnitud.length
    ? (
        sismosConMagnitud.reduce(
          (suma, sismo) => suma + sismo.magnitud,
          0,
        ) / sismosConMagnitud.length
      ).toFixed(1)
    : null

  return (
    <div className="container py-4">
      <div className="row mb-4">
        <div className="col-12">
          <Typography variant="h4" component="h1" gutterBottom>
            Últimos sismos
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Listado entregado por el BFF a partir de la API pública de Gael
            Cloud.
          </Typography>
        </div>
      </div>

      <SismoSummary
        ultimo={ultimo}
        maximo={maximo}
        promedio={promedio}
        cantidad={sismosConMagnitud.length}
      />

      <SismoTable
        sismos={sismos}
        cargando={cargando}
        error={error}
        fallback={fallback}
        ultimaConsulta={ultimaConsulta}
        onRefresh={getSismos}
      />
    </div>
  )
}

export default ImplementationContainer
