import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaAgendar() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Reserva"
        titulo="Agendar cita"
        descripcion="Elige servicios, estilista, fecha y horario."
      />
      <Marcador
        pendientes={[
          "Asistente de 3 pasos: servicios, estilista + fecha + horario, confirmación",
          "Duración total = suma de los servicios; solo bloques donde caben",
          "Resumen lateral: estilista, fecha y hora, servicios, duración, precio y botón Confirmar",
          "Datos: GET /api/estilistas, GET /api/disponibilidad, POST /api/citas",
        ]}
      />
    </>
  );
}
