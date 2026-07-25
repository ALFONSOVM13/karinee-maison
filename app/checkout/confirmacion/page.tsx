import Image from 'next/image'
import Link from 'next/link'

function generateOrderId() {
  return 'KM-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function ConfirmacionPage() {
  const orderId = generateOrderId()

  return (
    <div className="min-h-screen bg-[#F5F0E8] pt-16 flex flex-col">
      {/* Header */}
      <div className="border-b border-[#E8E0D5] bg-[#FDFAF6]">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <Link href="/">
            <Image
              src="/images/logo-karine.png"
              alt="Karinee Maison"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Success icon */}
        <div className="w-16 h-16 rounded-full border border-[#4A7A5A] flex items-center justify-center mb-8">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A7A5A" strokeWidth="1.5">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <span className="text-[10px] tracking-[0.5em] uppercase text-[#1A1A1A]/40 mb-3">
          Pedido confirmado
        </span>
        <h1 className="text-3xl md:text-4xl font-[family-name:var(--font-playfair)] italic mb-4">
          ¡Gracias por tu compra!
        </h1>
        <p className="text-sm text-[#1A1A1A]/50 tracking-wide max-w-sm leading-relaxed mb-2">
          Tu pedido ha sido recibido y está siendo procesado. Recibirás un correo de confirmación en los próximos minutos.
        </p>
        <p className="text-[11px] tracking-[0.3em] uppercase text-[#B8956A] mb-12">
          Número de orden: {orderId}
        </p>

        {/* Details card */}
        <div className="bg-[#FDFAF6] border border-[#E8E0D5] p-8 max-w-md w-full text-left mb-10">
          <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-5">
            Próximos pasos
          </h3>
          <div className="flex flex-col gap-5">
            {[
              {
                step: '01',
                title: 'Confirmación por email',
                desc: 'Enviaremos los detalles de tu pedido a tu correo electrónico.',
              },
              {
                step: '02',
                title: 'Preparación',
                desc: 'Tu pedido es preparado y empacado con cuidado en 1–2 días hábiles.',
              },
              {
                step: '03',
                title: 'Envío y seguimiento',
                desc: 'Recibirás un número de guía para rastrear tu paquete en tiempo real.',
              },
              {
                step: '04',
                title: 'Entrega',
                desc: 'Tu pedido llega en 3–5 días hábiles según tu ubicación.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <span className="text-[10px] tracking-[0.2em] text-[#B8956A] font-medium pt-0.5 shrink-0">
                  {item.step}
                </span>
                <div>
                  <p className="text-xs font-medium tracking-wide mb-0.5">{item.title}</p>
                  <p className="text-[11px] text-[#1A1A1A]/40 leading-relaxed tracking-wide">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
          <Link
            href="/tienda"
            className="flex-1 bg-[#1A1A1A] text-[#F5F0E8] text-[11px] tracking-[0.25em] uppercase py-4 text-center hover:bg-[#333] transition-colors"
          >
            Seguir comprando
          </Link>
          <Link
            href="/"
            className="flex-1 border border-[#1A1A1A] text-[#1A1A1A] text-[11px] tracking-[0.25em] uppercase py-4 text-center hover:bg-[#1A1A1A] hover:text-[#F5F0E8] transition-colors"
          >
            Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
