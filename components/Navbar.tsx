'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/cart-context'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const { openCart, itemCount } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#F5F0E8]/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/tienda"
              className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A] hover:opacity-50 transition-opacity"
            >
              Tienda
            </Link>
            <Link
              href="/tienda?cat=sets"
              className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A] hover:opacity-50 transition-opacity"
            >
              Sets
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span className={`block h-px w-6 bg-[#1A1A1A] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 bg-[#1A1A1A] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-[#1A1A1A] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

          {/* Logo center */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image
              src="/images/logo-karine.png"
              alt="Karinee Maison"
              width={180}
              height={48}
              className="h-10 w-auto object-contain mix-blend-multiply"
              priority
            />
          </Link>

          {/* Right nav */}
          <div className="flex items-center gap-6">
            <Link
              href="/tienda"
              className="hidden md:block text-xs tracking-[0.2em] uppercase text-[#1A1A1A] hover:opacity-50 transition-opacity"
            >
              Nosotros
            </Link>
            <button
              onClick={openCart}
              className="relative p-1 hover:opacity-50 transition-opacity"
              aria-label="Carrito"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#1A1A1A] text-[#F5F0E8] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#F5F0E8] transition-all duration-500 flex flex-col items-center justify-center gap-8 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {[
          { href: '/', label: 'Inicio' },
          { href: '/tienda', label: 'Tienda' },
          { href: '/tienda?cat=sets', label: 'Sets' },
          { href: '/tienda?cat=tops', label: 'Tops' },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-2xl tracking-[0.3em] uppercase font-light text-[#1A1A1A]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  )
}
