export default function LegalLayout({ title, updatedAt, children }) {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-stone-200 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-xl">
        <div className="mb-8 border-b border-white/10 pb-6">
          <p className="text-xs uppercase tracking-widest text-[#d4bd99] font-semibold">
            Castellana Asesores · Información Legal
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            {title}
          </h1>
          <p className="mt-2 text-xs text-stone-400">
            Última actualización: {updatedAt}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-stone-300">
          {children}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <a
            href="#inicio"
            className="text-xs font-bold uppercase tracking-widest text-[#d4bd99] hover:text-white transition-colors"
          >
            ← Volver al inicio
          </a>
          <a
            href="#contacto"
            className="px-5 py-2.5 bg-[#9e8a6b] hover:bg-[#8a7759] text-white text-xs font-bold uppercase tracking-widest rounded transition-colors"
          >
            Solicitar Cita
          </a>
        </div>
      </div>
    </main>
  );
}
