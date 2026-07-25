'use client'

import { useState, useMemo } from 'react'
import { products, Product } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

const CATEGORIES: { key: 'all' | Product['category']; label: string }[] = [
  { key: 'all', label: 'Todo' },
  { key: 'sets', label: 'Sets' },
  { key: 'tops', label: 'Tops' },
  { key: 'vestidos', label: 'Vestidos' },
]

const SORTS = [
  { key: 'default', label: 'Destacados' },
  { key: 'price-asc', label: 'Precio: menor a mayor' },
  { key: 'price-desc', label: 'Precio: mayor a menor' },
]

export default function TiendaPage() {
  const [category, setCategory] = useState<'all' | Product['category']>('all')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = category === 'all' ? [...products] : products.filter((p) => p.category === category)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [category, sort])

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#1A1A1A]/40">Karinee Maison</span>
        <h1 className="mt-2 text-4xl font-[family-name:var(--font-playfair)] italic">Colección</h1>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          {/* Category tabs */}
          <div className="flex gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-all ${
                  category === cat.key
                    ? 'bg-[#1A1A1A] text-[#F5F0E8]'
                    : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-[10px] tracking-[0.15em] uppercase bg-transparent border border-[#E8E0D5] px-3 py-2 outline-none text-[#1A1A1A]/60 hover:border-[#1A1A1A]/40 transition-colors cursor-pointer"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-[11px] text-[#1A1A1A]/40 tracking-wide mb-8">
          {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-[#1A1A1A]/40 tracking-wide text-sm">No hay productos en esta categoría.</p>
          </div>
        )}
      </div>
    </div>
  )
}
