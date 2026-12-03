import { createContext, useEffect, useRef, useState } from 'react'

import {
  fetchSismos,
  MENSAJE_ERROR,
  MENSAJE_TIMEOUT,
} from '../services/bffClient'

export const SismosContext = createContext()

export function SismosProvider({ children }) {
  const [sismos, setSismos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [fallback, setFallback] = useState(false)
  const [ultimaConsulta, setUltimaConsulta] = useState(null)
  const solicitudEnCurso = useRef(false)

  const getSismos = async () => {
    if (solicitudEnCurso.current) {
      return
    }

    solicitudEnCurso.current = true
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
    } catch (error) {
      setSismos([])
      setError(
        error?.message === MENSAJE_TIMEOUT ? MENSAJE_TIMEOUT : MENSAJE_ERROR,
      )
    } finally {
      solicitudEnCurso.current = false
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
