const BFF_URL = '/api/sismos'
const TIMEOUT_MS = 8000

export const MENSAJE_ERROR =
  'No fue posible obtener los sismos. Intenta nuevamente.'

export const MENSAJE_TIMEOUT =
  'El BFF tardó demasiado en responder. Intenta nuevamente.'

export async function fetchSismos() {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const respuesta = await fetch(BFF_URL, { signal: controller.signal })

    if (!respuesta.ok) {
      throw new Error(MENSAJE_ERROR)
    }

    const cuerpo = await respuesta.json()

    if (!Array.isArray(cuerpo?.data) || typeof cuerpo?.fallback !== 'boolean') {
      throw new Error(MENSAJE_ERROR)
    }

    return cuerpo
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error(MENSAJE_TIMEOUT, { cause: error })
    }

    throw new Error(MENSAJE_ERROR, { cause: error })
  } finally {
    clearTimeout(timeoutId)
  }
}
