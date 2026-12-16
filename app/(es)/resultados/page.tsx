import { Results } from "@/components/Results";
import { FinalCta } from "@/components/home/Sections";
import { es } from "@/lib/i18n/es";
import { alternatesFor } from "@/lib/i18n/routes";

export const metadata = { ...es.meta.resultados, alternates: alternatesFor("/resultados", "es") };

export default function ResultadosPage() {
  return (
    <>
      <Results />
      <FinalCta />
    </>
  );
}
