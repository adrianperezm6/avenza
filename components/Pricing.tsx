export function Pricing() {
  const plans = [
    {
      name: "Evaluación",
      price: "Gratis",
      priceDetail: "45–60 minutos",
      description: "Entendemos tu proceso y te decimos cómo automatizarlo",
      features: [
        "Revisión de tu WhatsApp actual",
        "Identificamos 2-3 oportunidades",
        "ROI estimado",
        "Sin compromiso",
      ],
      cta: "Agendar ahora",
      ctaHref: "https://calendly.com/adrianperez-easyconnectai",
      highlighted: false,
    },
    {
      name: "Piloto",
      price: "$997",
      priceDetail: "setup + $397/mes",
      description: "Tu agente en producción por 30 días para validar resultados",
      features: [
        "Agente WhatsApp funcionando",
        "Un flujo completo a elección",
        "Métricas en tiempo real",
        "30 días de prueba",
        "Soporte incluido",
      ],
      cta: "Empezar piloto",
      ctaHref: "/contacto",
      highlighted: true,
    },
    {
      name: "Plan a medida",
      price: "A medida",
      priceDetail: "Según necesidad",
      description: "Planes específicos: combinamos servicios según tu negocio",
      features: [
        "Múltiples servicios (WhatsApp + leads + inventario + datos)",
        "Soluciones custom end-to-end",
        "Integraciones complejas",
        "Soporte prioritario",
        "ROI garantizado",
      ],
      cta: "Contactar ventas",
      ctaHref: "/contacto",
      highlighted: false,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F5F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F1E1C] mb-4">
            Precios claros
          </h2>
          <p className="text-lg text-[#4F5359] max-w-2xl mx-auto">
            Evaluación gratis. Piloto de 30 días. Escala cuando funcione.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-8 relative transition-all duration-300 ${
                plan.highlighted
                  ? "border-2 border-[#1F1E1C] shadow-2xl scale-105"
                  : "border border-[rgba(0,0,0,0.1)] hover:border-[#1F1E1C] hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-[#1F1E1C] text-white text-sm font-semibold rounded-full">
                    Más popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-[#1F1E1C] mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-[#1F1E1C]">
                    {plan.price}
                  </span>
                </div>
                <p className="text-sm text-[#4F5359]">{plan.priceDetail}</p>
                <p className="text-[#4F5359] mt-3">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-[#22c55e] mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#1F1E1C] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.ctaHref}
                target={plan.ctaHref.startsWith("http") ? "_blank" : undefined}
                rel={
                  plan.ctaHref.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`block w-full py-3 text-center font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${
                  plan.highlighted
                    ? "bg-[#1F1E1C] text-white hover:bg-[#3245AC] hover:shadow-lg"
                    : "bg-white text-[#1F1E1C] border-2 border-[#1F1E1C] hover:bg-[#F5F6F7]"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
