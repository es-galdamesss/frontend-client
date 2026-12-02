import { createContext, useEffect, useState } from 'react'

import { fetchSismos } from '../services/bffClient'

export const SismosContext = createContext()

export function SismosProvider({ children }) {
  const [sismos, setSismos] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')
  const [fallback, setFallback] = useState(false)
  const [ultimaConsulta, setUltimaConsulta] = useState(null)

  const getSismos = async () => {
    setCargando(true)
    setError('')
    setFallback(false)

    try {
      const respuesta = await fetchSismos()

      setSismos(respuesta.data)
      setFallback(respuesta.fallback)

      if (!respuesta.fallback) {
        setUltimaConsulta(new Date())
      }
    } catch {
      setSismos([])
      setError('No fue posible obtener los sismos. Intenta nuevamente.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    getSismos()
  }, [])

  return (
    <SismosContext.Provider
      value={{
        sismos,
        cargando,
        error,
        fallback,
        ultimaConsulta,
        getSismos,
      }}
    >
      {children}
    </SismosContext.Provider>
  )
}
