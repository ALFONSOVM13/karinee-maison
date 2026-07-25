export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: 'sets' | 'tops' | 'vestidos'
  description: string
  details: string[]
  images: string[]
  sizes: string[]
  color: string
  material: string
  badge?: string
  featured?: boolean
  inStock: boolean
}

export const products: Product[] = [
  {
    id: 'set-arena',
    name: 'Set Arena',
    price: 147000,
    category: 'sets',
    description:
      'Conjunto de dos piezas en lino natural color arena. Top halter de cuello alto con caída fluida y short con pinzas de tiro alto. La combinación perfecta entre elegancia y comodidad.',
    details: [
      'Top halter de cuello alto',
      'Short con pinzas de tiro alto',
      'Cierre interno en el top',
      'Bolsillos frontales en el short',
      'Lavado a mano en agua fría',
    ],
    images: ['/images/set-arena.png', '/images/arena-principal.png', '/images/arena-2.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Arena',
    material: '100% Lino',
    badge: 'Más vendido',
    featured: true,
    inStock: true,
  },
  {
    id: 'set-luna',
    name: 'Set Luna',
    price: 128000,
    category: 'sets',
    description:
      'Vestido asimétrico en georgette blanco con tirantes finos. Silueta fluida con bajo irregular que crea movimiento con cada paso. Ideal para noches de verano.',
    details: [
      'Vestido asimétrico de tirantes finos',
      'Bajo irregular con efecto draped',
      'Forro interior completo',
      'Cierre lateral invisible',
      'Lavado en seco recomendado',
    ],
    images: ['/images/set-luna.png', '/images/luna-principal.png', '/images/luna-2.png', '/images/luna-3.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Blanco',
    material: '100% Georgette',
    badge: 'Nuevo',
    featured: true,
    inStock: true,
  },
  {
    id: 'set-marina',
    name: 'Set Marina',
    price: 143000,
    category: 'sets',
    description:
      'Conjunto en popelín azul marino profundo. Bustier con aros y cierre frontal en dorado paired con short de tiro alto. Una pieza que transita del día a la noche con naturalidad.',
    details: [
      'Bustier con aros y cierre dorado frontal',
      'Short de tiro alto con tablones',
      'Forro interior en el bustier',
      'Tela estructurada resistente',
      'Lavado a mano en agua fría',
    ],
    images: ['/images/set-marina.png', '/images/marina-principal.png', '/images/marina1.png', '/images/marina-2.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Marino',
    material: '97% Algodón, 3% Elastano',
    badge: 'Favorita',
    featured: true,
    inStock: true,
  },
  {
    id: 'set-oliva',
    name: 'Set Oliva',
    price: 173000,
    category: 'sets',
    description:
      'Conjunto de tres piezas en lino oliva. Crop top con textura horizontal acolchada, short de pierna ancha y pareo envolvente. Una colección dentro de una sola pieza.',
    details: [
      'Crop top con textura acolchada horizontal',
      'Short de pierna ancha con bolsillos',
      'Pareo / wrap envolvente incluido',
      'Se vende como set completo',
      'Lavado a mano en agua fría',
    ],
    images: [
      '/images/set-oliva-principal.png',
      '/images/set-oliva.png',
      '/images/oliva-principal.png',
      '/images/oliva-3.png',
      '/images/oliva-extra.png',
      '/images/set-oliva-3.png',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Oliva',
    material: '100% Lino',
    badge: 'Edición limitada',
    featured: true,
    inStock: true,
  },
  {
    id: 'set-rose',
    name: 'Set Rose',
    price: 147000,
    category: 'sets',
    description:
      'Conjunto en popelín rosa pálido. Top cruzado halter con abertura frontal y short con doble botón de tiro alto. Delicado y estructurado a la vez.',
    details: [
      'Top cruzado halter con abertura central',
      'Short de tiro alto con doble botón',
      'Bolsillos internos en el short',
      'Tela de algodón premium',
      'Lavado a mano recomendado',
    ],
    images: ['/images/set-rose.png', '/images/set-rose-1.png', '/images/set-rose-3.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Rose',
    material: '100% Algodón',
    featured: false,
    inStock: true,
  },
  {
    id: 'set-brisa',
    name: 'Set Brisa',
    price: 138000,
    category: 'sets',
    description:
      'Conjunto fluido en blanco roto. Top de espalda descubierta con amarre y short de lino de tiro medio. Perfecto para días de playa o escapadas de fin de semana.',
    details: [
      'Top de espalda descubierta con amarre',
      'Short de tiro medio en lino',
      'Ajuste tipo lazo en la espalda',
      'Tela ultraligera y transpirable',
      'Lavado a mano en agua fría',
    ],
    images: ['/images/set-brisa.png', '/images/brisa-princiapl.png', '/images/brisa-posterior.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Blanco roto',
    material: '100% Lino',
    inStock: true,
  },
  {
    id: 'top-arena',
    name: 'Top Arena',
    price: 85000,
    category: 'tops',
    description:
      'Top halter de cuello alto del Set Arena, disponible como pieza individual. Perfecto para combinar con diferentes bottoms.',
    details: [
      'Halter de cuello alto',
      'Cierre interno invisible',
      'Tela lino 100% natural',
      'Lavado a mano en agua fría',
    ],
    images: ['/images/arena-principal.png', '/images/arena-2.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Arena',
    material: '100% Lino',
    inStock: true,
  },
  {
    id: 'vestido-luna',
    name: 'Vestido Luna',
    price: 98000,
    category: 'vestidos',
    description:
      'El icónico vestido asimétrico de Luna disponible como pieza individual. Georgette blanco con tirantes finos y bajo irregular.',
    details: [
      'Vestido asimétrico de tirantes finos',
      'Bajo irregular con efecto draped',
      'Forro interior completo',
      'Lavado en seco recomendado',
    ],
    images: ['/images/luna-principal.png', '/images/luna-2.png', '/images/luna-3.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Blanco',
    material: '100% Georgette',
    inStock: true,
  },
  {
    id: 'top-oliva',
    name: 'Top Oliva',
    price: 95000,
    category: 'tops',
    description:
      'Crop top con textura horizontal acolchada del Set Oliva. Disponible como pieza individual para crear tus propios conjuntos.',
    details: [
      'Crop top con textura acolchada',
      'Tirantes anchos cuadrados',
      'Estructura semi-rígida',
      'Lavado a mano en agua fría',
    ],
    images: ['/images/oliva-principal.png', '/images/oliva-3.png', '/images/oliva-extra.png'],
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Oliva',
    material: '100% Lino',
    inStock: true,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.id === slug)
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}
