import Link from "next/link";
import { MarketGuide } from "@/components/MarketGuide";
import { landingMetadata } from "@/lib/landing-pages";
import { SALES_WHATSAPP, SALES_PHONE, CONTACT_EMAIL } from "@/lib/sales";

export const metadata = landingMetadata("usa", "es");
export default function EstadosUnidos() {
  return <MarketGuide market="usa" heading="Un asistente de IA para los clientes de tu negocio en Estados Unidos"
    intro="Atiende por WhatsApp y correo en inglés y, si lo necesitas, también en español. Tu asistente responde fuera de horario, reúne los datos de cada consulta y avisa a tu equipo cuando hace falta una persona."
    cta={["Escribirle a Adrian por WhatsApp", SALES_WHATSAPP]}>
    <h2>Una conversación en dos idiomas</h2>
    <p>Una familia solicita por correo una cotización para reparar el aire acondicionado. Por WhatsApp pregunta en español si alguien puede ir el sábado. El asistente reúne la información de ambos mensajes y comparte la solicitud con la persona que coordina las visitas.</p>
    <p>Tú eliges qué datos debe pedir, qué puede responder con tu lista de precios y en qué momento debe intervenir el equipo. Mira cómo funciona la <Link href="/atencion">atención por WhatsApp y correo</Link>.</p>
    <h2>Cómo se configura en 48 horas</h2>
    <ol><li>En una llamada de 30 minutos revisamos qué preguntas recibes y cuándo se quedan sin respuesta.</li>
      <li>Compartes tus horarios, servicios, catálogo, precios y preguntas frecuentes. Definimos los casos que van directamente a tu equipo.</li>
      <li>Configuramos el agente de Meta en WhatsApp Business y el correo de tu empresa. Probamos las respuestas y el traspaso a una persona antes de activarlo.</li></ol>
    <p>Las 48 horas cuentan desde que recibimos la información necesaria. En la <Link href="/como-funciona">guía de configuración</Link> puedes revisar qué preparar.</p>
    <h2>Ejemplos para negocios locales</h2>
    <p><strong>Clínicas y consultorios.</strong> El asistente responde sobre horarios y servicios. Recepción se encarga de confirmar las <Link href="/ejemplo-clinicas">solicitudes de cita</Link>.</p>
    <p><strong>Servicios a domicilio.</strong> Una empresa de plomería o climatización puede recoger los datos para una cotización mientras sus técnicos están en otra visita.</p>
    <p><strong>Talleres y concesionarios.</strong> Comparte la disponibilidad de un modelo y coordina una <Link href="/autos">prueba de manejo</Link>.</p>
    <p><strong>Inmobiliarias.</strong> Recoge la zona, el presupuesto y el tipo de vivienda para que el asesor pueda organizar una <Link href="/inmobiliarias">visita a la propiedad</Link>.</p>
    <p><strong>Tiendas.</strong> Responde consultas de tallas, existencias y retiro con los datos de tu <Link href="/inventario">inventario</Link>.</p>
    <h2>Precios en dólares y garantía</h2>
    <p>La configuración del agente cuesta US$149 para los primeros diez clientes y luego US$199. Los ajustes mensuales son opcionales, por US$39 al mes y sin permanencia mínima. El uso del agente se paga directamente a Meta.</p>
    <p>Si también necesitas una web, el plan de US$399 más US$49 al mes incluye el sitio, el asistente y los ajustes mensuales. Si el agente no responde bien durante los primeros 30 días, te devolvemos el importe de su configuración. La garantía se aplica solo a esa parte del <Link href="/precios">plan contratado</Link>.</p>
    <h2>Habla con Adrian</h2>
    <p>Escríbele al <a href={SALES_WHATSAPP}>{SALES_PHONE}</a>, envía un correo a <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a> o <Link href="/contacto">agenda una llamada</Link>. Para el sur de Florida, consulta las opciones de <Link href="/miami/agente-ia-whatsapp">diseño web y WhatsApp en Miami</Link>.</p>
  </MarketGuide>;
}
