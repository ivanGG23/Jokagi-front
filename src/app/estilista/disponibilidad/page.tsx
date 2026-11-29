import { DisponibilidadVista } from "@/modules/disponibilidad/ui/DisponibilidadVista";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
// TODO backend: reemplazar por la estilista de la sesión y GET /api/disponibilidad?estilista=<id>
import { estilistaActual, misBloquesDePrueba } from "@/modules/disponibilidad/mock";

export default function PaginaMiDisponibilidad() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi disponibilidad"
        descripcion="Los horarios en los que los clientes pueden agendar contigo. Solo puedes cambiar los que siguen libres."
      />
      <DisponibilidadVista idEstilista={estilistaActual.id_estilista} bloquesIniciales={misBloquesDePrueba} />
    </>
  );
}
