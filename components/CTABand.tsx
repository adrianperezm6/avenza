export function CTABand() {
  const calendlyUrl = "https://calendly.com/adrianperez-easyconnectai";

  return (
    <section className="py-16 md:py-20 bg-[#1F1E1C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
          Automatiza tu WhatsApp hoy
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Evaluación gratis de 45 minutos. Sin compromiso.
        </p>
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1F1E1C] text-lg font-semibold rounded-lg transition-all duration-200 hover:bg-white/90 hover:scale-105 active:scale-95 hover:shadow-2xl"
          >
          <svg
            className="w-6 h-6 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          Agenda tu auditoría ahora
        </a>
      </div>
    </section>
  );
}
