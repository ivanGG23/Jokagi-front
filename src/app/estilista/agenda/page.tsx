import { AgendaVista } from "@/modules/citas/ui/agenda/AgendaVista";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
// TODO backend: reemplazar por la estilista de la sesión, GET /api/disponibilidad?estilista=<id>
//   y GET /api/citas?estilista=<id>
import { misBloquesDePrueba, misCitasDePrueba } from "@/modules/disponibilidad/mock";

export default function PaginaMiAgenda() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi agenda"
        descripcion="Tus citas del día y los huecos libres de tu jornada."
      />
      <AgendaVista bloques={misBloquesDePrueba} citasIniciales={misCitasDePrueba} />
    </>
  );
}
