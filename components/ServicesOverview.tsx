export function ServicesOverview() {
  const services = [
    {
      icon: "💬",
      title: "Agentes de WhatsApp",
      description: "Responde, califica y agenda automáticamente",
      badge: "Más pedido",
    },
    {
      icon: "🎯",
      title: "Generación de leads",
      description: "Captura y califica prospectos constantemente",
      badge: null,
    },
    {
      icon: "📦",
      title: "Inventario",
      description: "Gestión automatizada de stock y productos",
      badge: null,
    },
    {
      icon: "🗄️",
      title: "Bases de datos",
      description: "Organización y manejo de datos CRM",
      badge: null,
    },
    {
      icon: "⚙️",
      title: "Planes a medida",
      description: "Soluciones custom para tu empresa",
      badge: null,
    },
  ];

  return (
    <section className="py-16 bg-[#F5F6F7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#1F1E1C] mb-3">
            Qué hacemos
          </h2>
          <p className="text-lg text-[#4F5359]">
            5 servicios claros para automatizar tu negocio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] transition-all duration-300 hover:border-[#1F1E1C] hover:shadow-lg relative"
            >
              {service.badge && (
                <div className="absolute -top-2 -right-2">
                  <span className="px-2 py-1 bg-[#1F1E1C] text-white text-xs font-semibold rounded">
                    {service.badge}
                  </span>
                </div>
              )}
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-[#1F1E1C] mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-[#4F5359]">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
