import { LegalPage } from "@/components/legal/LegalPage";
export const metadata = { title: "Eliminación de datos | Avenza", description: "Cómo pedir la eliminación de tus datos en Avenza.", alternates: { canonical: "/eliminacion-datos" } };
const EMAIL = "sales@easyconnectai.net";
export default function EliminacionDatosPage() {
  return (
    <LegalPage title="Eliminación de datos" updated="31 de octubre de 2026">
      <div><h2>Cómo pedir la eliminación</h2><p>Para pedir que eliminemos tus datos, usa cualquiera de estas opciones con el asunto o mensaje <strong>«Eliminar mis datos»</strong>:</p>
        <ul><li>Correo: <a href={`mailto:${EMAIL}?subject=Eliminar%20mis%20datos`}>{EMAIL}</a></li><li>WhatsApp: <a href="https://wa.me/17862758118">+1 786-275-8118</a></li></ul></div>
      <div><h2>Plazo</h2><p>Atendemos la solicitud en un plazo máximo de 30 días.</p></div>
      <div><h2>Responsable</h2><p>Digital Drive Solutions LLC (Florida, Estados Unidos), que opera como Avenza. Más detalles en nuestra <a href="/privacidad">Política de privacidad</a>.</p></div>
    </LegalPage>
  );
}
