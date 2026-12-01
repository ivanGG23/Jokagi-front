import { MiDisponibilidad } from "@/modules/disponibilidad/ui/MiDisponibilidad";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";

export default function PaginaMiDisponibilidad() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi disponibilidad"
        descripcion="Los horarios en los que los clientes pueden agendar contigo. Solo puedes cambiar los que siguen libres."
      />
      {/* Los bloques se piden desde el navegador con el token de la estilista (GET, POST y DELETE /api/disponibilidad) */}
      <MiDisponibilidad />
    </>
  );
}
