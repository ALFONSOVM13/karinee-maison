import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <Image
              src="/images/logo-karine.png"
              alt="Karinee Maison"
              width={160}
              height={42}
              className="h-9 w-auto object-contain brightness-0 invert opacity-90"
            />
            <p className="text-xs text-[#F5F0E8]/50 leading-relaxed max-w-xs tracking-wide">
              Diseñada en Colombia con tejidos cuidadosamente seleccionados. Cada pieza nace para vestir mujeres que eligen la elegancia sin esfuerzo.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity" aria-label="TikTok">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#F5F0E8]/40 font-medium">Colección</h4>
            {[
              { href: '/tienda', label: 'Todo' },
              { href: '/tienda?cat=sets', label: 'Sets' },
              { href: '/tienda?cat=tops', label: 'Tops' },
              { href: '/tienda?cat=vestidos', label: 'Vestidos' },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-xs tracking-wide text-[#F5F0E8]/60 hover:text-[#F5F0E8] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-[#F5F0E8]/40 font-medium">Información</h4>
            {[
              { href: '/', label: 'Nosotros' },
              { href: '/', label: 'Guía de tallas' },
              { href: '/', label: 'Envíos y devoluciones' },
              { href: '/', label: 'Cuidado de prendas' },
              { href: '/', label: 'Contacto' },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-xs tracking-wide text-[#F5F0E8]/60 hover:text-[#F5F0E8] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#F5F0E8]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-[#F5F0E8]/30 tracking-wide">
            © 2025 Karinee Maison. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-[11px] text-[#F5F0E8]/30 hover:text-[#F5F0E8]/60 transition-colors tracking-wide">
              Privacidad
            </Link>
            <Link href="/" className="text-[11px] text-[#F5F0E8]/30 hover:text-[#F5F0E8]/60 transition-colors tracking-wide">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
