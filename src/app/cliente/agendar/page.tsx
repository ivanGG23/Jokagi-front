import { AgendarWizard } from "@/modules/citas/ui/agendar/AgendarWizard";
// TODO backend: reemplazar por GET /api/servicios, GET /api/estilistas y GET /api/disponibilidad
import { bloquesDePrueba, estilistasDePrueba, serviciosDePrueba } from "@/modules/citas/mock";

export default function PaginaAgendar() {
  return <AgendarWizard servicios={serviciosDePrueba} estilistas={estilistasDePrueba} bloques={bloquesDePrueba} />;
}
