import Link from "next/link";
import { OG_IMAGE } from "@/lib/site-metadata";

const canonical = "https://avenza.io/ecuador/agente-ia-whatsapp";
const title = "Agente de IA para WhatsApp en Ecuador | Avenza";
const description = "Agente de IA que responde por WhatsApp y correo a compañías en Ecuador: califica clientes y agenda citas. Desde $149, con garantía de 30 días.";

export const metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "es_EC", type: "website", images: [OG_IMAGE] },
};

const faqs = [
  ["¿Funciona con mi número de WhatsApp actual?", "Puede usar su número actual o uno nuevo. Lo vemos con usted en la llamada de 30 minutos y le explicamos las opciones."],
  ["¿Necesito la API oficial de WhatsApp Business?", "Sí, para que el agente responda de forma estable y dentro de las reglas de Meta. Avenza se encarga de configurarla."],
  ["¿Me pueden bloquear el número?", "El riesgo viene sobre todo de herramientas no oficiales y envíos masivos. El agente de Avenza usa la API oficial de WhatsApp Business y respeta las reglas de Meta."],
  ["¿El agente reemplaza a mi equipo?", "No. Atiende las preguntas repetidas y los mensajes fuera de horario, y pasa a su equipo las conversaciones que necesitan a una persona."],
  ["¿Qué pasa si el agente no sabe la respuesta?", "No inventa. Le dice al cliente que una persona del equipo le responderá y le pasa la conversación con todo el historial."],
  ["¿Se conecta con mi calendario y mi CRM?", "Sí. Agenda citas en Google Calendar y registra las conversaciones en su CRM."],
  ["¿Cómo protegen los datos de mis clientes?", "Los datos se usan solo para atender a sus clientes y se manejan según la Ley Orgánica de Protección de Datos Personales del Ecuador. El número y las conversaciones son de su compañía."],
  ["¿Atienden a compañías en Quito, Guayaquil y Cuenca? ¿Cobran en dólares?", "Sí. Trabajamos con compañías de todo el Ecuador, incluidas Quito, Guayaquil y Cuenca, y cobramos en dólares (USD)."],
].map(([q, a]) => ({ q, a }));

const jsonLd = [
  {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  { "@context": "https://schema.org", "@type": "Organization", name: "Avenza", legalName: "Digital Drive Solutions LLC", url: "https://avenza.io", founder: { "@type": "Person", name: "Adrian Perez" } },
  { "@context": "https://schema.org", "@type": "Service", name: "Agente de IA para WhatsApp y correo", serviceType: "Agente de IA para WhatsApp y correo", provider: { "@type": "Organization", name: "Avenza", url: "https://avenza.io" }, areaServed: { "@type": "Country", name: "Ecuador" } },
];

function CallLink() {
  return <Link href="/contacto" className="inline-flex rounded-full bg-[#1F1E1C] px-6 py-3 text-sm font-medium text-white transition hover:brightness-110">Agenda tu llamada de 30 minutos</Link>;
}

export default function AgenteIaWhatsappEcuadorPage() {
  return <>
    {jsonLd.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    <main className="px-5 pb-20 pt-32 md:px-8 md:pt-44">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-sm text-[#4F5359]"><Link href="/" className="hover:text-[#1F1E1C]">Avenza</Link> / Ecuador</p>
        <header className="max-w-4xl">
          <h1 className="h-display text-4xl md:text-7xl">Agente de IA para WhatsApp en Ecuador que atiende, califica y agenda por ti</h1>
          <p className="mt-5 text-sm text-[#4F5359]">Actualizado el 26 de octubre de 2026 · Por Adrian Perez, fundador de Avenza</p>
          <p className="mt-7 text-lg leading-relaxed text-[#4F5359] md:text-xl">Avenza diseña el sitio web de su compañía, nuevo o rediseñado, con el agente de chat ya integrado, y suma un agente de IA que responde a sus clientes por WhatsApp y por correo, de día, de noche y el fin de semana. Desde $149, con garantía de 30 días.</p>
          <div className="mt-8"><CallLink /></div>
        </header>

        <section className="mt-20 border-t border-[#E4E6E9] pt-12">
          <h2 className="h-section text-3xl md:text-5xl">Qué hace un agente de IA en tu WhatsApp (y en tu correo)</h2>
          <p className="mt-6 max-w-4xl text-base leading-relaxed text-[#4F5359] md:text-lg">Un agente de IA para WhatsApp es un asistente que lee los mensajes de sus clientes, entiende lo que piden y responde como lo haría su equipo, sin menús de opciones. En Avenza el mismo agente atiende WhatsApp y correo, con un solo historial por cliente.</p>
          <ul className="mt-7 list-disc space-y-3 pl-6 leading-relaxed text-[#4F5359]"><li>Responde preguntas sobre sus servicios, horarios y ubicación.</li><li>Hace las preguntas que su equipo haría para saber si el cliente está listo para comprar.</li><li>Agenda citas, visitas o llamadas en su Google Calendar.</li><li>Registra cada conversación en su CRM.</li><li>Pasa la conversación a una persona de su equipo cuando hace falta.</li></ul>
          <p className="mt-6 leading-relaxed text-[#4F5359]">Aprende cómo vende su compañía: sus servicios, sus respuestas habituales y sus reglas.</p>
        </section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12">
          <h2 className="h-section text-3xl md:text-5xl">Agente de IA vs chatbot de menú</h2>
          <p className="mt-6 leading-relaxed text-[#4F5359]">Un chatbot de menú solo sigue opciones fijas (&quot;marque 1, marque 2&quot;); un agente de IA entiende mensajes escritos con libertad y responde según el contexto.</p>
          <div className="mt-7 overflow-x-auto rounded-3xl bg-[#F5F6F7] p-5 md:p-8"><table className="w-full min-w-[600px] text-left text-sm md:text-base"><thead><tr className="border-b border-[#E4E6E9]"><th className="py-3 pr-5"></th><th className="py-3 pr-5">Chatbot de menú</th><th className="py-3">Agente de IA de Avenza</th></tr></thead><tbody className="divide-y divide-[#E4E6E9]">
            <tr><th className="py-3 pr-5 font-medium">Cómo responde</th><td className="py-3 pr-5">Opciones fijas</td><td className="py-3">Lenguaje natural, según la pregunta</td></tr>
            <tr><th className="py-3 pr-5 font-medium">Mensajes libres</th><td className="py-3 pr-5">Se pierde si el cliente se sale del menú</td><td className="py-3">Los entiende</td></tr>
            <tr><th className="py-3 pr-5 font-medium">Canales</th><td className="py-3 pr-5">Normalmente solo WhatsApp</td><td className="py-3">WhatsApp y correo, un historial por cliente</td></tr>
            <tr><th className="py-3 pr-5 font-medium">Califica clientes</th><td className="py-3 pr-5">No</td><td className="py-3">Sí, con las preguntas de su equipo</td></tr>
            <tr><th className="py-3 pr-5 font-medium">Agenda</th><td className="py-3 pr-5">Rara vez</td><td className="py-3">Sí, en Google Calendar</td></tr>
            <tr><th className="py-3 pr-5 font-medium">Cuando no sabe</th><td className="py-3 pr-5">Repite el menú</td><td className="py-3">Pasa la conversación a una persona</td></tr>
          </tbody></table></div>
          <p className="mt-6 leading-relaxed"><strong>Qué preguntarle a cualquier proveedor:</strong> ¿Atiende también el correo? ¿Quién es dueño del número y de los datos? ¿Puedo exportar mis conversaciones? ¿Qué pasa cuando el agente no sabe la respuesta?</p>
        </section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12">
          <h2 className="h-section text-3xl md:text-5xl">Cómo funciona con Avenza: llamada, construimos y probamos, producción, mejora</h2>
          <p className="mt-6 leading-relaxed text-[#4F5359]">Todo empieza con una llamada de 30 minutos con Adrian Perez, fundador de Avenza.</p>
          <ol className="mt-7 space-y-4"><li className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>1. Llamada de 30 minutos.</strong> Conversamos sobre su compañía, cómo le escriben sus clientes y qué necesita de su sitio web.</li><li className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>2. Sitio web y agente.</strong> Diseñamos su sitio, nuevo o rediseñado, con el chat integrado, y configuramos el agente con la información de su compañía.</li><li className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>3. Construimos y probamos.</strong> Lo probamos con conversaciones reales por WhatsApp y correo, y usted ve cada conversación.</li><li className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>4. Producción y mejora.</strong> Cuando responde bien, lo activa. El agente sigue trabajando y lo ajustamos según las conversaciones reales.</li></ol>
        </section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12">
          <h2 className="h-section text-3xl md:text-5xl">Para tu sector</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2"><p className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>Clínicas y consultorios.</strong> El agente responde sobre servicios y horarios, agenda citas y envía recordatorios. Los datos de pacientes se manejan según la Ley Orgánica de Protección de Datos Personales.</p><p className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>Inmobiliarias.</strong> Califica a cada interesado (zona, tipo de propiedad, forma de pago) y agenda visitas con su asesor.</p><p className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>Concesionarios.</strong> Responde sobre modelos disponibles y opciones de financiamiento con la información que usted le da, y agenda pruebas de manejo.</p><p className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed"><strong>Tiendas.</strong> Toma pedidos, responde sobre disponibilidad y da seguimiento a los clientes.</p><p className="rounded-2xl bg-[#F5F6F7] p-5 leading-relaxed md:col-span-2"><strong>Servicios.</strong> Responde consultas, pide los datos necesarios y agenda la visita o la llamada.</p></div>
        </section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12">
          <h2 className="h-section text-3xl md:text-5xl">WhatsApp Business API: ¿la necesito? ¿Me bloquean el número?</h2>
          <p className="mt-6 leading-relaxed text-[#4F5359]">Para que un agente de IA responda en WhatsApp de forma estable se usa la API oficial de WhatsApp Business (WhatsApp Business Platform de Meta). Nosotros la configuramos por usted.</p>
          <ul className="mt-6 list-disc space-y-3 pl-6 leading-relaxed text-[#4F5359]"><li><strong>Número actual:</strong> puede usar su número actual o uno nuevo; lo vemos con usted en la llamada.</li><li><strong>Bloqueos:</strong> los riesgos de bloqueo suelen venir de herramientas no oficiales que conectan WhatsApp por código QR desde la web o envían mensajes masivos. Con la API oficial y siguiendo las reglas de Meta, ese riesgo se reduce.</li><li><strong>Ventana de 24 horas:</strong> cuando un cliente le escribe, la compañía puede responderle libremente durante 24 horas. Fuera de esa ventana, Meta exige plantillas de mensaje aprobadas (marketing, utilidad o servicio). El agente trabaja dentro de esas reglas.</li></ul>
        </section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12"><h2 className="h-section text-3xl md:text-5xl">¿Cuánto cuesta?</h2><p className="mt-6 leading-relaxed text-[#4F5359]">El agente de Meta cuesta $149 de configuración para los primeros 10 clientes (luego $199), con Ajustes mensuales opcionales por $39/mes. Web + Agente cuesta $399 + $49/mes, con Ajustes mensuales incluidos. El uso del agente lo paga directo a Meta.</p></section>

        <section className="mt-16 border-t border-[#E4E6E9] pt-12"><h2 className="h-section text-3xl md:text-5xl">Preguntas frecuentes</h2><div className="mt-7 divide-y divide-[#E4E6E9] border-y border-[#E4E6E9]">{faqs.map(({ q, a }) => <article key={q} className="py-6"><h3 className="text-lg font-medium md:text-xl">{q}</h3><p className="mt-3 leading-relaxed text-[#4F5359]">{a}</p></article>)}</div></section>

        <section className="mt-16 rounded-[32px] bg-[#F5F6F7] p-7 md:p-12"><h2 className="h-section text-3xl md:text-5xl">Agenda tu llamada de 30 minutos</h2><p className="mt-6 max-w-4xl leading-relaxed text-[#4F5359]">Agenda una llamada de 30 minutos con Adrian Perez, fundador de Avenza. Le mostramos cómo quedaría su sitio web con el chat integrado y cómo respondería el agente a sus clientes por WhatsApp y correo. Desde $149, con garantía de 30 días.</p><div className="mt-7"><CallLink /></div></section>
        <nav aria-label="Enlaces relacionados" className="mt-10 flex gap-6 text-sm text-[#4F5359]"><Link href="/" className="underline underline-offset-4 hover:text-[#1F1E1C]">Inicio</Link><Link href="/contacto" className="underline underline-offset-4 hover:text-[#1F1E1C]">Contacto</Link></nav>
      </div>
    </main>
  </>;
}
