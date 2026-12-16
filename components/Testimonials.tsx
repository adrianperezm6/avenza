export function Testimonials() {
  const testimonials = [
    {
      quote:
        "Pasamos de perder 40% de consultas por respuesta lenta a convertir el 78% en visitas agendadas. Nuestros agentes ahora solo atienden leads calificados y listos para ver propiedades.",
      author: "María González",
      role: "Directora Comercial, Inmobiliaria Andes",
      initials: "MG",
    },
    {
      quote:
        "El agente maneja 90% de preguntas sobre financiamiento, modelos y disponibilidad automáticamente. Solo escalamos cuando el cliente quiere agendar test drive o negociar precio.",
      author: "Luis Ramírez",
      role: "Gerente de Ventas, Auto Center",
      initials: "LR",
    },
    {
      quote:
        "Implementamos el piloto en 2 semanas. La auditoría inicial nos mostró que perdíamos 60% de consultas nocturnas. Ahora capturamos todo 24/7 sin contratar personal extra.",
      author: "Ana Rodríguez",
      role: "Fundadora, Boutique Moda LatAm",
      initials: "AR",
    },
    {
      quote:
        "Nuestro costo por cita agendada bajó 60%. El agente trabaja mientras dormimos y nunca se cansa de hacer seguimiento a pacientes que postponen.",
      author: "Dr. Jorge Vásquez",
      role: "Director, Clínica Dental Premium",
      initials: "JV",
    },
    {
      quote:
        "Lo mejor: integración total con nuestro CRM inmobiliario. Cada conversación se registra automáticamente con presupuesto, zona de interés y nivel de urgencia.",
      author: "Patricia Salazar",
      role: "Gerente TI, Bienes Raíces Ecuador",
      initials: "PS",
    },
    {
      quote:
        "En 30 días del piloto vimos ROI positivo. Ahora tenemos 3 agentes distintos para ventas, soporte post-venta y recordatorios de servicio técnico.",
      author: "Carlos Mendoza",
      role: "CEO, Grupo Automotriz del Sur",
      initials: "CM",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F5F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-normal text-[#1F1E1C] mb-4">
            Negocios en toda LatAm confían en Avenza
          </h2>
          <p className="text-xl text-[#4F5359] max-w-3xl mx-auto">
            Lee testimonios reales de equipos que transformaron su atención al cliente con agentes de IA.
          </p>
        </div>

        {/* Testimonial Grid 3x2 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-[rgba(0,0,0,0.1)] transition-all duration-300 hover:border-[#1F1E1C] hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-12 h-12 bg-[#1F1E1C] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-[#1F1E1C]">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-[#4F5359]">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-[#1F1E1C] leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-[#4F5359] italic">
            * Testimonios ficticios ilustrativos. Resultados pueden variar según
            implementación.
          </p>
        </div>
      </div>
    </section>
  );
}
