import Image from 'next/image'
import Link from 'next/link'
import { getFeaturedProducts, products, formatPrice } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import NewsletterForm from '@/components/NewsletterForm'

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#F5F0E8]">
        {/* Background editorial collage */}
        <div className="absolute inset-0 grid grid-cols-3 gap-0 opacity-20 pointer-events-none">
          {[
            '/images/luna-principal.png',
            '/images/arena-principal.png',
            '/images/marina-principal.png',
          ].map((src, i) => (
            <div key={i} className="relative overflow-hidden">
              <Image src={src} alt="" fill className="object-cover object-top scale-110" />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 text-center flex flex-col items-center gap-8 px-6">
          <span className="text-[10px] tracking-[0.5em] uppercase text-[#1A1A1A]/60">
            Nueva Colección · 2025
          </span>
          <Image
            src="/images/logo-karine.png"
            alt="Karinee Maison"
            width={340}
            height={90}
            className="w-72 md:w-96 h-auto mix-blend-multiply"
            priority
          />
          <p className="text-sm text-[#1A1A1A]/60 max-w-xs leading-relaxed tracking-wide font-light">
            Prendas de autor para la mujer que elige la elegancia sin esfuerzo.
          </p>
          <div className="flex gap-4 mt-2">
            <Link
              href="/tienda"
              className="bg-[#1A1A1A] text-[#F5F0E8] text-[11px] tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-[#333] transition-colors"
            >
              Ver colección
            </Link>
            <Link
              href="/tienda?cat=sets"
              className="border border-[#1A1A1A] text-[#1A1A1A] text-[11px] tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-[#1A1A1A] hover:text-[#F5F0E8] transition-colors"
            >
              Nuestros sets
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-[#1A1A1A] animate-pulse" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-[#1A1A1A] text-[#F5F0E8] py-3 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {Array(6).fill(0).map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.4em] uppercase shrink-0">
              Diseñado en Colombia &nbsp;·&nbsp; Tejidos Naturales &nbsp;·&nbsp; Envío a todo el país &nbsp;·&nbsp; Hecho para durar
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-baseline justify-between mb-12">
          <div>
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#1A1A1A]/40">Colección</span>
            <h2 className="mt-1 text-3xl font-[family-name:var(--font-playfair)] italic text-[#1A1A1A]">
              Piezas destacadas
            </h2>
          </div>
          <Link
            href="/tienda"
            className="text-[11px] tracking-[0.2em] uppercase underline underline-offset-4 hover:opacity-50 transition-opacity hidden md:block"
          >
            Ver todo
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 2} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link href="/tienda" className="text-[11px] tracking-[0.2em] uppercase underline underline-offset-4">
            Ver todo
          </Link>
        </div>
      </section>

      {/* ── EDITORIAL BANNER (Set Oliva) ── */}
      <section className="grid md:grid-cols-2 min-h-[70vh]">
        <div className="relative bg-[#3D4A35] order-2 md:order-1">
          <Image
            src="/images/set-oliva-principal.png"
            alt="Set Oliva"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="bg-[#F5F0E8] flex flex-col justify-center px-12 md:px-20 py-16 gap-6 order-1 md:order-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#1A1A1A]/40">Edición limitada</span>
          <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-playfair)] italic leading-tight">
            Set Oliva
          </h2>
          <p className="text-sm text-[#1A1A1A]/60 leading-relaxed max-w-xs tracking-wide">
            Tres piezas en lino oliva natural. Crop top, short wide-leg y pareo envolvente — una colección completa en un solo set.
          </p>
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-[family-name:var(--font-playfair)]">
              {formatPrice(173000)}
            </span>
            <span className="text-xs text-[#1A1A1A]/40 tracking-wide">COP</span>
          </div>
          <Link
            href="/producto/set-oliva"
            className="self-start bg-[#1A1A1A] text-[#F5F0E8] text-[11px] tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-[#333] transition-colors"
          >
            Ver set
          </Link>
        </div>
      </section>

      {/* ── BRAND VALUES ── */}
      <section className="bg-[#FDFAF6] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center mb-14">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#1A1A1A]/40">Nuestra filosofía</span>
          <h2 className="mt-3 text-3xl font-[family-name:var(--font-playfair)] italic">
            Elegancia sin esfuerzo
          </h2>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: '◇',
              title: 'Tejidos naturales',
              desc: 'Lino, algodón y georgette seleccionados por su textura y durabilidad. Materiales que respiran y mejoran con el tiempo.',
            },
            {
              icon: '◈',
              title: 'Hecho en Colombia',
              desc: 'Cada prenda se confecciona localmente con atención al detalle. Apoyamos la industria de moda colombiana.',
            },
            {
              icon: '◉',
              title: 'Diseño intemporal',
              desc: 'Siluetas limpias pensadas para durar más allá de las tendencias. Piezas que puedes usar de múltiples formas.',
            },
          ].map((v) => (
            <div key={v.title} className="flex flex-col items-center text-center gap-4">
              <span className="text-2xl text-[#B8956A]">{v.icon}</span>
              <h3 className="text-sm tracking-[0.15em] uppercase font-medium">{v.title}</h3>
              <p className="text-xs text-[#1A1A1A]/50 leading-relaxed tracking-wide">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── GRID EDITORIAL ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="text-2xl font-[family-name:var(--font-playfair)] italic">Toda la colección</h2>
          <Link href="/tienda" className="text-[11px] tracking-[0.2em] uppercase underline underline-offset-4 hover:opacity-50 transition-opacity">
            Ver tienda
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.slice(0, 6).map((p) => (
            <Link key={p.id} href={`/producto/${p.id}`} className="group relative overflow-hidden aspect-[3/4] bg-[#EDE8DF]">
              <Image
                src={p.images[0]}
                alt={p.name}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-sm font-medium">{p.name}</p>
                <p className="text-white/70 text-xs mt-0.5">{formatPrice(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-[#1A1A1A] py-20 px-6 text-center">
        <div className="max-w-md mx-auto flex flex-col items-center gap-6">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#F5F0E8]/40">Exclusivo</span>
          <h2 className="text-2xl font-[family-name:var(--font-playfair)] italic text-[#F5F0E8]">
            Sé la primera en saberlo
          </h2>
          <p className="text-xs text-[#F5F0E8]/50 leading-relaxed tracking-wide">
            Nuevos lanzamientos, acceso anticipado a colecciones y descuentos exclusivos para suscriptoras.
          </p>
          <NewsletterForm />
        </div>
      </section>

    </>
  )
}
