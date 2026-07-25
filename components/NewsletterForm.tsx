'use client'

export default function NewsletterForm() {
  return (
    <form className="w-full flex" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="Tu correo electrónico"
        className="flex-1 bg-transparent border border-[#F5F0E8]/20 text-[#F5F0E8] placeholder-[#F5F0E8]/30 text-xs px-4 py-3 outline-none focus:border-[#F5F0E8]/50 transition-colors tracking-wide"
      />
      <button
        type="submit"
        className="bg-[#F5F0E8] text-[#1A1A1A] text-[10px] tracking-[0.25em] uppercase px-6 py-3 hover:bg-[#E8E0D5] transition-colors shrink-0"
      >
        Suscribirse
      </button>
    </form>
  )
}
