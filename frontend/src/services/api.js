// Servicio centralizado de acceso a la API SmartInventory.
// Toda llamada HTTP de la aplicación pasa por este archivo: los componentes
// nunca usan fetch directamente, así si cambia la URL base, el contrato
// de la API, o queremos agregar manejo de errores global, se hace en un
// solo lugar.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076'

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`)
  } catch (networkError) {
    // La API no respondió en absoluto (servidor caído, CORS, sin red, etc.)
    throw new ApiError('No se pudo establecer conexión con la API', 0)
  }

  if (!response.ok) {
    throw new ApiError(`La API respondió con error ${response.status}`, response.status)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.text()
}

export const api = {
  /**
   * Consulta el endpoint de salud del sistema.
   * GET /api/status/ping -> "pong"
   */
  async ping() {
    return request('/api/status/ping')
  },

  /**
   * Obtiene todos los productos del inventario.
   * GET /api/products -> Product[]
   */
  async getProducts() {
    return request('/api/products')
  }
}

export { ApiError, API_URL }
