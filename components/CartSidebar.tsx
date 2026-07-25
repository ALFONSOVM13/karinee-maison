'use client'

import { useCart } from '@/lib/cart-context'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'
import { formatPrice } from '@/lib/products'

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } = useCart()

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/30 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FDFAF6] z-50 flex flex-col transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#E8E0D5]">
          <span className="text-xs tracking-[0.25em] uppercase font-medium">
            Carrito {itemCount > 0 && `(${itemCount})`}
          </span>
          <button onClick={closeCart} className="hover:opacity-50 transition-opacity" aria-label="Cerrar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C8A97E" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="text-sm text-[#1A1A1A]/50 tracking-wide">Tu carrito está vacío</p>
              <button
                onClick={closeCart}
                className="text-xs tracking-[0.2em] uppercase underline underline-offset-4 hover:opacity-60 transition-opacity"
              >
                Explorar colección
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="flex gap-4">
                  <div className="relative w-24 h-28 bg-[#F5F0E8] flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <p className="text-sm font-medium tracking-wide">{item.product.name}</p>
                      <p className="text-xs text-[#1A1A1A]/50 mt-0.5 tracking-widest uppercase">Talla {item.size}</p>
                      <p className="text-xs text-[#1A1A1A]/50 mt-0.5">{item.product.material}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-[#E8E0D5]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F0E8] transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="text-xs w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F0E8] transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.size)}
                    className="self-start p-1 hover:opacity-40 transition-opacity text-[#1A1A1A]/40"
                    aria-label="Eliminar"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-[#E8E0D5] flex flex-col gap-4">
            <div className="flex justify-between text-sm">
              <span className="text-[#1A1A1A]/60 tracking-wide">Subtotal</span>
              <span className="font-medium">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-[#1A1A1A]/40 text-center tracking-wide">
              Envío calculado al momento del pago
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-[#1A1A1A] text-[#F5F0E8] text-xs tracking-[0.25em] uppercase py-4 text-center hover:bg-[#333] transition-colors"
            >
              Finalizar compra
            </Link>
            <button
              onClick={closeCart}
              className="text-xs tracking-[0.2em] uppercase underline underline-offset-4 hover:opacity-60 transition-opacity text-center"
            >
              Seguir comprando
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
