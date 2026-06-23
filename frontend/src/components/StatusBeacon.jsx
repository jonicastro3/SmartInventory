import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

const STATE = {
  CHECKING: 'checking',
  ONLINE: 'online',
  OFFLINE: 'offline'
}

/**
 * Indicador de estado del sistema ("baliza"): consulta /api/status/ping
 * al montar y refleja si el backend está disponible. Pensado como la luz
 * piloto de una máquina de depósito, no como un badge de SaaS genérico.
 */
export default function StatusBeacon() {
  const [state, setState] = useState(STATE.CHECKING)

  useEffect(() => {
    let isMounted = true

    api
      .ping()
      .then(() => {
        if (isMounted) setState(STATE.ONLINE)
      })
      .catch(() => {
        if (isMounted) setState(STATE.OFFLINE)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const config = {
    [STATE.CHECKING]: {
      dot: 'bg-graphite',
      ring: '',
      label: 'VERIFICANDO',
      sub: 'consultando /api/status/ping'
    },
    [STATE.ONLINE]: {
      dot: 'bg-sage animate-beacon',
      ring: 'ring-2 ring-sage/30',
      label: 'SISTEMA EN LÍNEA',
      sub: 'respuesta: pong'
    },
    [STATE.OFFLINE]: {
      dot: 'bg-brick animate-beaconOff',
      ring: 'ring-2 ring-brick/30',
      label: 'SIN CONEXIÓN',
      sub: 'la API no responde'
    }
  }[state]

  return (
    <div className="flex items-center gap-3 font-mono text-xs">
      <span className={`relative flex h-2.5 w-2.5 rounded-full ${config.dot} ${config.ring}`} />
      <div className="leading-tight">
        <div className="tracking-widest2 text-paper">{config.label}</div>
        <div className="text-paper/40">{config.sub}</div>
      </div>
    </div>
  )
}
