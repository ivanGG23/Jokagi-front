import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaAgendaGeneral() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Centro de operaciones"
        titulo="Agenda general del salón"
        descripcion="Control centralizado de citas y disponibilidad de todos los estilistas."
      />
      <Marcador
        pendientes={[
          "Filtros: fecha, Día / Semana, estilista y estado de la cita",
          "Una columna por estilista con sus citas (estado, cliente, servicios, monto)",
          "Panel lateral Disponibilidad del día: turno y porcentaje de ocupación por estilista",
          "El administrador solo consulta y cancela citas",
          "Datos: cita, disponibilidad, estilista, usuario",
        ]}
      />
    </>
  );
}
