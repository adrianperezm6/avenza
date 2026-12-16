import { Solutions } from "@/components/Solutions";
import { FinalCta } from "@/components/home/Sections";
import { es } from "@/lib/i18n/es";
import { alternatesFor } from "@/lib/i18n/routes";

export const metadata = { ...es.meta.soluciones, alternates: alternatesFor("/soluciones", "es") };

export default function SolucionesPage() {
  return (
    <>
      <Solutions />
      <FinalCta />
    </>
  );
}
