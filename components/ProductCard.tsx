'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Product, formatPrice } from '@/lib/products'

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const secondImage = product.images[1] || product.images[0]

  return (
    <Link href={`/producto/${product.id}`} className="group block">
      <div
        className="relative overflow-hidden bg-[#F5F0E8] aspect-[3/4]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 bg-[#1A1A1A] text-[#F5F0E8] text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
            {product.badge}
          </span>
        )}

        {/* Primary image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          className={`object-cover object-top transition-all duration-700 ${hovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
        />

        {/* Secondary image */}
        <Image
          src={secondImage}
          alt={`${product.name} vista alternativa`}
          fill
          className={`object-cover object-top transition-all duration-700 ${hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        />

        {/* Quick add overlay */}
        <div className={`absolute bottom-0 left-0 right-0 bg-[#1A1A1A]/90 py-3 text-center transition-all duration-300 ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <span className="text-[#F5F0E8] text-[10px] tracking-[0.25em] uppercase">Ver producto</span>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
          <span className="text-sm text-[#1A1A1A]/70">{formatPrice(product.price)}</span>
        </div>
        <p className="text-[11px] text-[#1A1A1A]/40 tracking-wider uppercase mt-0.5">{product.color} · {product.material}</p>
      </div>
    </Link>
  )
}
