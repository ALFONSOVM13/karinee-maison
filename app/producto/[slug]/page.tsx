'use client'

import { use, useState } from 'react'
import { getProductBySlug, products, formatPrice } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/ProductCard'

const CARE_ICONS: Record<string, string> = {
  'Lavado a mano en agua fría': '♒',
  'Lavado en seco recomendado': '○',
  'No usar secadora': '✕',
  'Planchar a baja temperatura': '△',
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [detailOpen, setDetailOpen] = useState<string | null>('Detalles')

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const accordionItems = [
    {
      label: 'Detalles',
      content: (
        <ul className="flex flex-col gap-2">
          {product.details.map((d) => (
            <li key={d} className="flex items-start gap-2 text-xs text-[#1A1A1A]/60 tracking-wide">
              <span className="mt-0.5 text-[#B8956A]">—</span>
              {d}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Material',
      content: (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-[#1A1A1A]/60 tracking-wide">{product.material}</p>
          <p className="text-xs text-[#1A1A1A]/40 tracking-wide">
            Todos nuestros tejidos son cuidadosamente seleccionados por su calidad y textura.
          </p>
        </div>
      ),
    },
    {
      label: 'Envío y devoluciones',
      content: (
        <div className="flex flex-col gap-3 text-xs text-[#1A1A1A]/60 tracking-wide">
          <p>✦ Envío nacional en 3-5 días hábiles</p>
          <p>✦ Envío gratis en compras mayores a $200.000 COP</p>
          <p>✦ Devoluciones hasta 15 días después de recibido</p>
          <p>✦ Cambios de talla sin costo adicional</p>
        </div>
      ),
    },
    {
      label: 'Cuidado de la prenda',
      content: (
        <div className="flex flex-col gap-2 text-xs text-[#1A1A1A]/60 tracking-wide">
          {product.details
            .filter((d) => d.toLowerCase().includes('lavado') || d.toLowerCase().includes('planchar'))
            .map((d) => (
              <p key={d}>✦ {d}</p>
            ))}
          <p>✦ Guardar alejado de luz directa</p>
          <p>✦ Almacenar doblado, no colgado para tejidos de lino</p>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-5">
        <nav className="flex gap-2 text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/40">
          <Link href="/" className="hover:text-[#1A1A1A] transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/tienda" className="hover:text-[#1A1A1A] transition-colors">Tienda</Link>
          <span>/</span>
          <span className="text-[#1A1A1A]">{product.name}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-20">
          {/* ── IMAGE GALLERY ── */}
          <div className="flex gap-3">
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="hidden md:flex flex-col gap-2 w-16">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-square bg-[#EDE8DF] overflow-hidden transition-all ${
                      activeImage === i ? 'ring-1 ring-[#1A1A1A]' : 'opacity-50 hover:opacity-80'
                    }`}
                  >
                    <Image src={img} alt={`Vista ${i + 1}`} fill className="object-cover object-top" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1">
              <div className="relative aspect-[3/4] bg-[#EDE8DF] overflow-hidden">
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-[#1A1A1A] text-[#F5F0E8] text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                    {product.badge}
                  </span>
                )}
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>

              {/* Mobile thumbnails */}
              {product.images.length > 1 && (
                <div className="md:hidden flex gap-2 mt-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative w-14 aspect-square bg-[#EDE8DF] overflow-hidden transition-all ${
                        activeImage === i ? 'ring-1 ring-[#1A1A1A]' : 'opacity-50'
                      }`}
                    >
                      <Image src={img} alt={`Vista ${i + 1}`} fill className="object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── PRODUCT INFO ── */}
          <div className="flex flex-col gap-7 md:pt-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/40">{product.category === 'sets' ? 'Set completo' : product.category}</span>
                {product.badge && (
                  <span className="text-[9px] tracking-[0.2em] uppercase bg-[#B8956A]/15 text-[#B8956A] px-2 py-0.5">{product.badge}</span>
                )}
              </div>
              <h1 className="text-4xl font-[family-name:var(--font-playfair)] italic">{product.name}</h1>
              <p className="text-2xl mt-3 font-[family-name:var(--font-playfair)]">{formatPrice(product.price)}</p>
              <p className="text-xs text-[#1A1A1A]/40 mt-1 tracking-wide">COP · Impuestos incluidos</p>
            </div>

            <p className="text-sm text-[#1A1A1A]/60 leading-relaxed tracking-wide">{product.description}</p>

            {/* Size selector */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[11px] tracking-[0.2em] uppercase font-medium">Talla</span>
                <button className="text-[10px] tracking-[0.15em] uppercase underline underline-offset-4 text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors">
                  Guía de tallas
                </button>
              </div>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false) }}
                    className={`w-12 h-12 text-xs tracking-wider font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-[#1A1A1A] text-[#F5F0E8]'
                        : sizeError
                        ? 'border border-red-400 text-red-400 hover:bg-red-50'
                        : 'border border-[#E8E0D5] hover:border-[#1A1A1A] text-[#1A1A1A]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="mt-2 text-[11px] text-red-500 tracking-wide">Por favor selecciona una talla</p>
              )}
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-300 ${
                added
                  ? 'bg-[#4A7A5A] text-white'
                  : 'bg-[#1A1A1A] text-[#F5F0E8] hover:bg-[#333]'
              }`}
            >
              {added ? '✓ Añadido al carrito' : 'Añadir al carrito'}
            </button>

            <div className="flex items-center gap-3 justify-center">
              <span className="text-[10px] text-[#1A1A1A]/40 tracking-wide">✦</span>
              <span className="text-[10px] text-[#1A1A1A]/40 tracking-wide">Envío gratis en compras +$200.000</span>
              <span className="text-[10px] text-[#1A1A1A]/40 tracking-wide">✦</span>
            </div>

            {/* Accordion */}
            <div className="border-t border-[#E8E0D5]">
              {accordionItems.map((item) => (
                <div key={item.label} className="border-b border-[#E8E0D5]">
                  <button
                    onClick={() => setDetailOpen(detailOpen === item.label ? null : item.label)}
                    className="w-full flex justify-between items-center py-4 text-[11px] tracking-[0.2em] uppercase text-left"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#1A1A1A]/40 transition-transform duration-200"
                      style={{ transform: detailOpen === item.label ? 'rotate(45deg)' : 'none' }}>
                      +
                    </span>
                  </button>
                  {detailOpen === item.label && (
                    <div className="pb-5">{item.content}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RELATED PRODUCTS ── */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="text-2xl font-[family-name:var(--font-playfair)] italic">También te puede gustar</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
