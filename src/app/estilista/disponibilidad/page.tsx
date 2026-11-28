import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaMiDisponibilidad() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Portal estilista"
        titulo="Mi disponibilidad"
        descripcion="Define los bloques de horario en los que los clientes pueden reservar contigo."
      />
      <Marcador
        pendientes={[
          "Esta pantalla todavía no tiene diseño en Figma",
          "Generar varios bloques a la vez: rango de fechas, días de la semana, horario y duración del bloque",
          "Lista de bloques; solo los libres se pueden editar o borrar",
          "Los bloques de un mismo estilista no pueden traslaparse (lo valida la BD)",
          "Datos: tabla disponibilidad",
        ]}
      />
    </>
  );
}
