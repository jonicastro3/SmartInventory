const currencyFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 0
})

function stockLevel(stock) {
  if (stock <= 10) return { label: 'BAJO', className: 'text-brick border-brick' }
  if (stock <= 30) return { label: 'MEDIO', className: 'text-signal border-signal' }
  return { label: 'OK', className: 'text-sage border-sage' }
}

export default function ProductTable({ products, loading }) {
  if (loading) {
    return (
      <div className="border-2 border-dashed border-ink/20 px-6 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-widest2 text-ink/50">
          cargando inventario…
        </p>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="border-2 border-dashed border-ink/20 px-6 py-16 text-center">
        <p className="font-display text-lg text-ink">Sin resultados</p>
        <p className="mt-1 font-body text-sm text-ink/50">
          Ningún producto coincide con la búsqueda. Probá con otro nombre o categoría.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto border-2 border-ink">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-ink bg-ink text-paper">
            <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-widest2">ID</th>
            <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-widest2">Producto</th>
            <th className="px-4 py-3 font-mono text-[11px] uppercase tracking-widest2">Categoría</th>
            <th className="px-4 py-3 text-right font-mono text-[11px] uppercase tracking-widest2">Stock</th>
            <th className="px-4 py-3 text-right font-mono text-[11px] uppercase tracking-widest2">Precio</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => {
            const level = stockLevel(p.stock)
            return (
              <tr
                key={p.id}
                className={`border-b border-ink/10 ${i % 2 === 1 ? 'bg-ink/[0.03]' : ''} hover:bg-signal/[0.06]`}
              >
                <td className="px-4 py-3 font-mono text-xs text-ink/40">
                  {String(p.id).padStart(3, '0')}
                </td>
                <td className="px-4 py-3 font-body text-sm font-medium text-ink">{p.name}</td>
                <td className="px-4 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-wide text-ink/60">
                    {p.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`inline-block border px-2 py-0.5 font-mono text-xs ${level.className}`}>
                    {p.stock} · {level.label}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm text-ink">
                  {currencyFormatter.format(p.price)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
