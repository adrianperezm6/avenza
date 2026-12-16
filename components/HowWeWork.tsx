export function HowWeWork() {
  const steps = [
    {
      number: "1",
      title: "Recibimos el lead",
      description: "Cliente te contacta por WhatsApp",
      icon: "📱",
    },
    {
      number: "2",
      title: "Agente responde",
      description: "En menos de 60 segundos, 24/7",
      icon: "⚡",
    },
    {
      number: "3",
      title: "Califica y agenda",
      description: "Confirma presupuesto, necesidad y cita",
      icon: "📅",
    },
    {
      number: "4",
      title: "Tu equipo cierra",
      description: "Solo atiendes leads calificados y listos",
      icon: "✅",
    },
  ];

  return (
    <section className="py-16 bg-white border-y border-[rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F1E1C] mb-3">
            Qué hacemos
          </h2>
          <p className="text-lg text-[#4F5359]">
            Automatizamos tu WhatsApp de principio a fin
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] transition-all duration-300 hover:border-[#1F1E1C] hover:shadow-lg"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#1F1E1C] text-white rounded-full flex items-center justify-center text-sm font-bold">
                {step.number}
              </div>

              {/* Icon */}
              <div className="text-4xl mb-4">{step.icon}</div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-[#1F1E1C] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#4F5359] leading-relaxed">
                {step.description}
              </p>

              {/* Arrow Connector */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 text-[#4F5359]">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
