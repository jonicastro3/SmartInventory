import { API_URL } from '../services/api.js'

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="border-2 border-brick bg-brick/5 px-5 py-4">
      <p className="font-mono text-xs uppercase tracking-widest2 text-brick">
        Error de conexión
      </p>
      <p className="mt-1 font-body text-sm text-ink">
        {message}. Verificá que la API esté corriendo en{' '}
        <code className="bg-ink/5 px-1 font-mono text-xs">{API_URL}</code>.
      </p>
      <button
        onClick={onRetry}
        className="mt-3 border-2 border-ink px-4 py-1.5 font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        Reintentar
      </button>
    </div>
  )
}
