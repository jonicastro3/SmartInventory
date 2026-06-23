import { useEffect, useMemo, useState } from 'react'
import { api } from './services/api.js'
import StatusBeacon from './components/StatusBeacon.jsx'
import FilterBar from './components/FilterBar.jsx'
import ProductTable from './components/ProductTable.jsx'
import ErrorBanner from './components/ErrorBanner.jsx'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  function loadProducts() {
    setLoading(true)
    setError(null)
    api
      .getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message || 'Error desconocido'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    )
  }, [products, query])

  const totalUnidades = useMemo(
    () => products.reduce((acc, p) => acc + p.stock, 0),
    [products]
  )

  return (
    <div className="min-h-screen">
      {/* Header tipo cabecera de planilla / etiqueta de depósito */}
      <header className="border-b-4 border-signal bg-ink px-6 py-5 sm:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest2 text-signal">
              Actividad N°8 — Programación Aplicada II
            </p>
            <h1 className="font-display text-3xl uppercase tracking-wide text-paper sm:text-4xl">
              SmartInventory
            </h1>
          </div>
          <StatusBeacon />
        </div>
      </header>

      <main className="paper-texture min-h-[calc(100vh-96px)] px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Resumen rápido tipo ficha de depósito */}
          <section className="grid grid-cols-2 gap-px border-2 border-ink bg-ink sm:grid-cols-4">
            <SummaryCell label="SKUs" value={products.length} />
            <SummaryCell label="Unidades totales" value={totalUnidades} />
            <SummaryCell
              label="Stock bajo"
              value={products.filter((p) => p.stock <= 10).length}
              accent="brick"
            />
            <SummaryCell
              label="Categorías"
              value={new Set(products.map((p) => p.category)).size}
            />
          </section>

          {error ? (
            <ErrorBanner message={error} onRetry={loadProducts} />
          ) : (
            <>
              <FilterBar
                query={query}
                onQueryChange={setQuery}
                total={products.length}
                visible={filtered.length}
              />
              <ProductTable products={filtered} loading={loading} />
            </>
          )}
        </div>
      </main>

      <footer className="border-t border-ink/10 bg-paper px-6 py-4 sm:px-10">
        <p className="mx-auto max-w-5xl font-mono text-[11px] uppercase tracking-widest2 text-ink/40">
          Frontend for Backend · Conectado a la Web API SmartInventory (.NET 9)
        </p>
      </footer>
    </div>
  )
}

function SummaryCell({ label, value, accent }) {
  const accentClass = accent === 'brick' && value > 0 ? 'text-brick' : 'text-ink'
  return (
    <div className="bg-paper px-5 py-4">
      <p className="font-mono text-[10px] uppercase tracking-widest2 text-ink/40">{label}</p>
      <p className={`font-display text-3xl ${accentClass}`}>{value}</p>
    </div>
  )
}
