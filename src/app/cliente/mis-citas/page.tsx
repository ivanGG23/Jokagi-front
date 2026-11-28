import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaMisCitas() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal del cliente"
        titulo="Mis citas"
        descripcion="Consulta tu próxima cita y tu historial."
      />
      <Marcador
        pendientes={[
          "Próximas citas con opción de cancelar",
          "Historial: completadas y canceladas",
          "Botón para iniciar una nueva reserva",
          "Datos: GET /api/citas/mias, PATCH /api/citas/:id/cancelar",
        ]}
      />
    </>
  );
}
