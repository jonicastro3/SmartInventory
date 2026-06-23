/**
 * Filtro client-side por nombre o categoría sobre la lista de productos
 * ya cargada en memoria (no dispara nuevas llamadas a la API).
 */
export default function FilterBar({ query, onQueryChange, total, visible }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar por nombre o categoría…"
          aria-label="Buscar productos por nombre o categoría"
          className="w-full rounded-none border-2 border-ink bg-paper px-4 py-2 font-body text-sm text-ink placeholder:text-ink/40 focus:outline-none"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-widest2 text-ink/30">
          filtro
        </span>
      </div>
      <p className="font-mono text-xs uppercase tracking-widest2 text-ink/50">
        mostrando {visible} / {total} ítems
      </p>
    </div>
  )
}
