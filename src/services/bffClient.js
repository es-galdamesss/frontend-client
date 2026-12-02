const BFF_URL = '/api/sismos'

export async function fetchSismos() {
  const respuesta = await fetch(BFF_URL)

  if (!respuesta.ok) {
    throw new Error('No fue posible consultar el BFF.')
  }

  const cuerpo = await respuesta.json()

  if (!Array.isArray(cuerpo?.data) || typeof cuerpo?.fallback !== 'boolean') {
    throw new Error('El BFF devolvió una respuesta inesperada.')
  }

  return cuerpo
}
