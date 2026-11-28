import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaMiAgenda() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi agenda"
        descripcion="Tus citas del día o de la semana, y los huecos libres de tu jornada."
      />
      <Marcador
        pendientes={[
          "Selector de fecha y alternancia Día / Semana",
          "Tarjetas resumen: citas del día, ocupación estimada, ventana disponible",
          "Línea de tiempo con citas (estado, cliente, servicios, monto) y bloques libres",
          "Ficha de la cita seleccionada con acciones: Marcar servicio iniciado, Completar",
          "Datos: cita, cita_servicio, servicio, usuario y disponibilidad del estilista",
        ]}
      />
    </>
  );
}
