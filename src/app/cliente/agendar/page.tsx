import { AgendarWizard } from "@/modules/citas/ui/agendar/AgendarWizard";
import { idsDesdeTexto } from "@/modules/servicios/reglas";
// TODO backend: reemplazar por GET /api/servicios, GET /api/estilistas y GET /api/disponibilidad
import { bloquesDePrueba, estilistasDePrueba } from "@/modules/citas/mock";
import { serviciosDePrueba } from "@/modules/servicios/mock";

interface Props {
  // En Next 16 los parámetros de la URL llegan como promesa: hay que esperarlos con await
  searchParams: Promise<{ servicios?: string }>;
}

export default async function PaginaAgendar({ searchParams }: Props) {
  const { servicios } = await searchParams; // /cliente/agendar?servicios=1,3 -> "1,3"
  const serviciosIniciales = idsDesdeTexto(servicios, serviciosDePrueba);

  return (
    <AgendarWizard
      servicios={serviciosDePrueba}
      estilistas={estilistasDePrueba}
      bloques={bloquesDePrueba}
      serviciosIniciales={serviciosIniciales}
    />
  );
}
