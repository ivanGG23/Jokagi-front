import { MiAgenda } from "@/modules/citas/ui/agenda/MiAgenda";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";

export default function PaginaMiAgenda() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi agenda"
        descripcion="Tus citas del día y los huecos libres de tu jornada."
      />
      {/* La agenda se pide desde el navegador con el token de la estilista (GET /api/citas y /api/disponibilidad) */}
      <MiAgenda />
    </>
  );
}
