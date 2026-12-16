export function TrustStrip() {
  const metrics = [
    { value: "<60s", label: "Tiempo de respuesta" },
    { value: "24/7", label: "Disponibilidad" },
  ];

  return (
    <section className="py-12 bg-white border-y border-[rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-8 text-center">
          {metrics.map((metric, index) => (
            <div key={index}>
              <p className="text-2xl md:text-3xl font-bold text-[#1F1E1C] mb-1">
                {metric.value}
              </p>
              <p className="text-sm text-[#4F5359]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
