import Link from "next/link";
import { LegalPage } from "@/components/legal/LegalPage";
import { landingMetadata } from "@/lib/landing-pages";
import { LandingData } from "@/components/LandingData";

export const metadata = landingMetadata("privacy", "es");

const EMAIL = "sales@easyconnectai.net";
export default function PrivacidadPage() {
  return (
    <>
    <LandingData name="privacy" lang="es" />
    <LegalPage title="Política de privacidad" updated="31 de octubre de 2026">
      <div><h2>Responsable del tratamiento</h2><p>El responsable de los datos es Digital Drive Solutions LLC (Florida, Estados Unidos), que opera bajo la marca Avenza. Contacto: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p></div>
      <div><h2>Datos que tratamos</h2><p>A través de WhatsApp Business Platform (Meta) tratamos números de teléfono, nombres, el contenido de los mensajes y la información de las cuentas de empresa conectadas. Usamos estos datos únicamente para prestar el servicio de agente de IA en nombre de nuestros clientes empresariales.</p></div>
      <div><h2>Encargados del tratamiento</h2><ul><li>Vercel Inc.: alojamiento de la web y del servicio.</li><li>Anthropic PBC: proveedor del modelo de IA que usa el agente.</li></ul></div>
      <div><h2>No vendemos datos</h2><p>No vendemos datos personales. No compartimos datos con autoridades, salvo cuando la ley lo exige.</p></div>
      <div><h2>Conservación</h2><p>Conservamos solo los datos necesarios para prestar el servicio y durante el tiempo necesario para ello.</p></div>
      <div><h2>Seguridad</h2><p>Aplicamos medidas técnicas y organizativas razonables para proteger los datos frente a accesos no autorizados, pérdida o alteración.</p></div>
      <div><h2>Tus derechos</h2><p>Puedes pedir acceso, corrección o eliminación de tus datos escribiendo a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p></div>
      <div><h2>Cómo eliminar tus datos</h2><p>Sigue las instrucciones de nuestra página de <Link href="/eliminacion-datos">Eliminación de datos</Link>.</p></div>
    </LegalPage></>
  );
}
