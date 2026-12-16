export function ProblemStrip() {
  const problems = [
    "Leads de WhatsApp esperan horas sin respuesta",
    "Consultas fuera de horario se pierden para siempre",
    "Citas sin confirmar = sillas vacías o visitas perdidas",
  ];

  return (
    <section className="py-12 bg-[#F5F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-sm font-semibold text-[#4F5359] uppercase tracking-wide mb-6">
            Problemas que resolvemos
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 bg-white rounded-lg p-4 border border-[rgba(0,0,0,0.1)]"
            >
              <div className="w-6 h-6 rounded-full bg-[#1F1E1C] flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <p className="text-[#1F1E1C] font-medium">{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
