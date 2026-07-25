'use client'

import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/products'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Step = 'contacto' | 'envio' | 'pago'

const STEPS: { key: Step; label: string; num: number }[] = [
  { key: 'contacto', label: 'Contacto', num: 1 },
  { key: 'envio', label: 'Envío', num: 2 },
  { key: 'pago', label: 'Pago', num: 3 },
]

const DEPARTAMENTOS = [
  'Antioquia', 'Bogotá D.C.', 'Valle del Cauca', 'Cundinamarca', 'Atlántico',
  'Bolívar', 'Santander', 'Nariño', 'Córdoba', 'Boyacá', 'Tolima', 'Meta',
  'Cauca', 'Risaralda', 'Magdalena', 'Caldas', 'Sucre', 'Norte de Santander',
  'Quindío', 'Cesar', 'Huila', 'La Guajira', 'Chocó', 'Otros',
]

export default function CheckoutPage() {
  const { items, total, formattedTotal, clearCart } = useCart()
  const router = useRouter()
  const [step, setStep] = useState<Step>('contacto')
  const [loading, setLoading] = useState(false)

  const [paymentMethod, setPaymentMethod] = useState<'tarjeta' | 'pse' | 'nequi' | 'addi'>('tarjeta')
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', telefono: '',
    departamento: '', ciudad: '', direccion: '', apartamento: '', codigoPostal: '',
    cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '',
    nequiPhone: '', pseBank: '',
  })

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const formatCardNumber = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 4)
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
  }

  const shipping = total >= 200000 ? 0 : 12000
  const grandTotal = total + shipping

  const handleNext = () => {
    if (step === 'contacto') setStep('envio')
    else if (step === 'envio') setStep('pago')
    else handlePlaceOrder()
  }

  const handlePlaceOrder = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    clearCart()
    router.push('/checkout/confirmacion')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F0E8] pt-16 flex flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-[#1A1A1A]/50 tracking-wide text-sm">Tu carrito está vacío.</p>
        <Link
          href="/tienda"
          className="bg-[#1A1A1A] text-[#F5F0E8] text-[11px] tracking-[0.25em] uppercase px-8 py-3.5"
        >
          Ver colección
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-16">
      {/* Header */}
      <div className="border-b border-[#E8E0D5] bg-[#FDFAF6]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/">
            <Image src="/images/logo-karine.png" alt="Karinee Maison" width={140} height={36} className="h-8 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-0">
            {STEPS.map((s, i) => (
              <div key={s.key} className="flex items-center">
                <button
                  onClick={() => {
                    if (s.num < STEPS.find((x) => x.key === step)!.num) setStep(s.key)
                  }}
                  className={`flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors ${
                    step === s.key
                      ? 'text-[#1A1A1A]'
                      : s.num < STEPS.find((x) => x.key === step)!.num
                      ? 'text-[#B8956A] cursor-pointer'
                      : 'text-[#1A1A1A]/30'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium border ${
                    step === s.key ? 'bg-[#1A1A1A] text-[#F5F0E8] border-[#1A1A1A]' :
                    s.num < STEPS.find((x) => x.key === step)!.num ? 'bg-[#B8956A] text-white border-[#B8956A]' :
                    'border-[#E8E0D5]'
                  }`}>
                    {s.num < STEPS.find((x) => x.key === step)!.num ? '✓' : s.num}
                  </span>
                  {s.label}
                </button>
                {i < STEPS.length - 1 && <span className="text-[#E8E0D5] text-xs">›</span>}
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-[1fr_400px] gap-10 items-start">
        {/* ── FORM ── */}
        <div>
          {/* Step 1: Contacto */}
          {step === 'contacto' && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-[family-name:var(--font-playfair)] italic">Información de contacto</h2>
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Nombre" value={form.nombre} onChange={(v) => set('nombre', v)} />
                <FormField label="Apellido" value={form.apellido} onChange={(v) => set('apellido', v)} />
              </div>
              <FormField label="Correo electrónico" type="email" value={form.email} onChange={(v) => set('email', v)} />
              <FormField label="Teléfono" type="tel" value={form.telefono} onChange={(v) => set('telefono', v)} placeholder="+57 300 000 0000" />
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" className="mt-0.5 accent-[#1A1A1A]" />
                <span className="text-xs text-[#1A1A1A]/50 tracking-wide leading-relaxed">
                  Acepto recibir novedades, lanzamientos y promociones de Karinee Maison.
                </span>
              </label>
            </div>
          )}

          {/* Step 2: Envío */}
          {step === 'envio' && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-[family-name:var(--font-playfair)] italic">Dirección de envío</h2>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">Departamento</label>
                <select
                  value={form.departamento}
                  onChange={(e) => set('departamento', e.target.value)}
                  className="w-full bg-white border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors text-[#1A1A1A]"
                >
                  <option value="">Seleccionar...</option>
                  {DEPARTAMENTOS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <FormField label="Ciudad / Municipio" value={form.ciudad} onChange={(v) => set('ciudad', v)} />
              <FormField label="Dirección" value={form.direccion} onChange={(v) => set('direccion', v)} placeholder="Calle, Carrera, Avenida..." />
              <FormField label="Apartamento / Torre / Oficina (opcional)" value={form.apartamento} onChange={(v) => set('apartamento', v)} />
              <FormField label="Código postal (opcional)" value={form.codigoPostal} onChange={(v) => set('codigoPostal', v)} />

              {/* Shipping options */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 mb-3">Método de envío</p>
                <div className="flex flex-col gap-2">
                  {[
                    { label: 'Envío estándar', detail: '3–5 días hábiles', price: 12000 },
                    { label: 'Envío express', detail: '1–2 días hábiles', price: 22000 },
                  ].map((opt) => (
                    <label key={opt.label} className="flex items-center justify-between p-4 border border-[#E8E0D5] bg-white cursor-pointer hover:border-[#1A1A1A] transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shipping" defaultChecked={opt.label.includes('estándar')} className="accent-[#1A1A1A]" />
                        <div>
                          <p className="text-xs font-medium tracking-wide">{opt.label}</p>
                          <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide">{opt.detail}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium">
                        {shipping === 0 && opt.label.includes('estándar') ? 'Gratis' : formatPrice(opt.price)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Pago */}
          {step === 'pago' && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-[family-name:var(--font-playfair)] italic">Método de pago</h2>

              {/* Payment method selector */}
              <div className="grid grid-cols-2 gap-2">
                {([
                  { key: 'tarjeta', label: 'Tarjeta', sub: 'Visa · Mastercard · Amex', icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                  )},
                  { key: 'pse', label: 'PSE', sub: 'Transferencia bancaria', icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9"/></svg>
                  )},
                  { key: 'nequi', label: 'Nequi', sub: 'Pago con tu celular', icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>
                  )},
                  { key: 'addi', label: 'Addi', sub: 'Compra ahora, paga después', icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
                  )},
                ] as const).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setPaymentMethod(m.key)}
                    className={`flex items-center gap-3 p-4 border text-left transition-all ${
                      paymentMethod === m.key
                        ? 'border-[#1A1A1A] bg-white'
                        : 'border-[#E8E0D5] bg-white hover:border-[#1A1A1A]/40'
                    }`}
                  >
                    <span className={paymentMethod === m.key ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]/30'}>
                      {m.icon}
                    </span>
                    <div>
                      <p className="text-xs font-medium tracking-wide">{m.label}</p>
                      <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide mt-0.5">{m.sub}</p>
                    </div>
                    {paymentMethod === m.key && (
                      <span className="ml-auto w-4 h-4 rounded-full bg-[#1A1A1A] flex items-center justify-center">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tarjeta form */}
              {paymentMethod === 'tarjeta' && (
                <div className="flex flex-col gap-4 border border-[#E8E0D5] p-5 bg-white">
                  <FormField label="Nombre en la tarjeta" value={form.cardName} onChange={(v) => set('cardName', v)} placeholder="Exactamente como aparece en la tarjeta" />
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">Número de tarjeta</label>
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={form.cardNumber}
                        onChange={(e) => set('cardNumber', formatCardNumber(e.target.value))}
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-[#FDFAF6] border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors tracking-widest"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                        <div className="w-7 h-4 bg-[#E8E0D5] rounded-sm opacity-60" />
                        <div className="w-7 h-4 bg-[#E8E0D5] rounded-sm opacity-40" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">Vencimiento</label>
                      <input type="text" inputMode="numeric" value={form.cardExpiry} onChange={(e) => set('cardExpiry', formatExpiry(e.target.value))} placeholder="MM/AA" className="w-full bg-[#FDFAF6] border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors tracking-widest" />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">CVC</label>
                      <input type="text" inputMode="numeric" value={form.cardCvc} onChange={(e) => set('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="•••" className="w-full bg-[#FDFAF6] border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors tracking-widest" />
                    </div>
                  </div>
                </div>
              )}

              {/* PSE form */}
              {paymentMethod === 'pse' && (
                <div className="flex flex-col gap-4 border border-[#E8E0D5] p-5 bg-white">
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">Banco</label>
                    <select
                      value={form.pseBank}
                      onChange={(e) => set('pseBank', e.target.value)}
                      className="w-full bg-[#FDFAF6] border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors text-[#1A1A1A]"
                    >
                      <option value="">Selecciona tu banco...</option>
                      {['Bancolombia','Davivienda','Banco de Bogotá','BBVA','Scotiabank Colpatria','Banco Popular','Nequi','Daviplata','Banco Caja Social','Banco Agrario','Banco de Occidente','Banco Falabella'].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="bg-[#F5F0E8] px-4 py-3 text-[11px] text-[#1A1A1A]/50 tracking-wide leading-relaxed">
                    Serás redirigido al portal de tu banco para completar el pago de forma segura.
                  </div>
                </div>
              )}

              {/* Nequi form */}
              {paymentMethod === 'nequi' && (
                <div className="flex flex-col gap-4 border border-[#E8E0D5] p-5 bg-white">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-full bg-[#7B2D8B] flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold tracking-tight">N</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide">Nequi</p>
                      <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide">Pago instantáneo desde tu app</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">Número de celular Nequi</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={form.nequiPhone}
                      onChange={(e) => set('nequiPhone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="300 000 0000"
                      className="w-full bg-[#FDFAF6] border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors tracking-widest"
                    />
                  </div>
                  <div className="bg-[#F5F0E8] px-4 py-3 text-[11px] text-[#1A1A1A]/50 tracking-wide leading-relaxed">
                    Recibirás una notificación push en tu app Nequi para aprobar el pago.
                  </div>
                </div>
              )}

              {/* Addi */}
              {paymentMethod === 'addi' && (
                <div className="flex flex-col gap-4 border border-[#E8E0D5] p-5 bg-white">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-full bg-[#00C897] flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold tracking-tight">A</span>
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wide">Addi — Compra ahora, paga después</p>
                      <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide">Sin intereses en cuotas quincenales</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[2, 4, 6].map((cuotas) => (
                      <div key={cuotas} className="border border-[#E8E0D5] p-3 text-center">
                        <p className="text-xs font-medium tracking-wide">{cuotas} cuotas</p>
                        <p className="text-[10px] text-[#1A1A1A]/50 mt-0.5 tracking-wide">
                          {formatPrice(Math.ceil(grandTotal / cuotas))} c/u
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#F0FBF8] border border-[#00C897]/20 px-4 py-3 text-[11px] text-[#1A1A1A]/60 tracking-wide leading-relaxed">
                    ✓ Sin intereses &nbsp;·&nbsp; ✓ Aprobación inmediata &nbsp;·&nbsp; ✓ Solo necesitas tu cédula
                  </div>
                  <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide">
                    Al confirmar serás redirigido a Addi para completar tu solicitud de crédito.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 text-[10px] text-[#1A1A1A]/40 tracking-wide">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                Pago 100% seguro con encriptación SSL
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-8 flex items-center justify-between">
            {step !== 'contacto' ? (
              <button
                onClick={() => setStep(step === 'pago' ? 'envio' : 'contacto')}
                className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 flex items-center gap-2 hover:text-[#1A1A1A] transition-colors"
              >
                ← Volver
              </button>
            ) : (
              <Link href="/tienda" className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 flex items-center gap-2 hover:text-[#1A1A1A] transition-colors">
                ← Seguir comprando
              </Link>
            )}
            <button
              onClick={handleNext}
              disabled={loading}
              className="bg-[#1A1A1A] text-[#F5F0E8] text-[11px] tracking-[0.25em] uppercase px-10 py-4 hover:bg-[#333] transition-colors disabled:opacity-50 flex items-center gap-3"
            >
              {loading && (
                <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {step === 'pago' ? 'Confirmar pedido' : 'Continuar'}
            </button>
          </div>
        </div>

        {/* ── ORDER SUMMARY ── */}
        <div className="bg-[#FDFAF6] border border-[#E8E0D5] p-6 flex flex-col gap-5">
          <h3 className="text-[11px] tracking-[0.25em] uppercase font-medium">Tu pedido</h3>

          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <li key={`${item.product.id}-${item.size}`} className="flex gap-3 items-start">
                <div className="relative w-16 h-20 bg-[#F5F0E8] flex-shrink-0 overflow-hidden">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover object-top" />
                  <span className="absolute -top-1.5 -right-1.5 bg-[#1A1A1A] text-[#F5F0E8] text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 flex flex-col gap-0.5">
                  <p className="text-xs font-medium tracking-wide">{item.product.name}</p>
                  <p className="text-[10px] text-[#1A1A1A]/40 tracking-widest uppercase">Talla {item.size}</p>
                  <p className="text-xs mt-1">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#E8E0D5] pt-4 flex flex-col gap-2.5">
            <div className="flex justify-between text-xs text-[#1A1A1A]/60 tracking-wide">
              <span>Subtotal</span>
              <span>{formattedTotal}</span>
            </div>
            <div className="flex justify-between text-xs text-[#1A1A1A]/60 tracking-wide">
              <span>Envío</span>
              <span>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm font-medium tracking-wide border-t border-[#E8E0D5] pt-2.5 mt-1">
              <span>Total</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
            <p className="text-[10px] text-[#1A1A1A]/40 tracking-wide">Incluye impuestos · COP</p>
          </div>

          {total >= 200000 && (
            <div className="bg-[#F0F5F1] px-4 py-3 text-[10px] text-[#4A7A5A] tracking-wide">
              ✓ Envío gratis aplicado a tu pedido
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function FormField({
  label, value, onChange, type = 'text', placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string
}) {
  return (
    <div>
      <label className="text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A]/50 block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-[#E8E0D5] px-4 py-3 text-sm outline-none focus:border-[#1A1A1A] transition-colors placeholder-[#1A1A1A]/20 tracking-wide"
      />
    </div>
  )
}
