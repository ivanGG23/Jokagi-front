import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaCatalogoServicios() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Catálogo"
        titulo="Nuestros servicios"
        descripcion="Explora los tratamientos, compara duración y precio, y elige uno o varios para tu visita."
      />
      <Marcador
        pendientes={[
          "Buscador por nombre y filtro por categoría (la tabla servicio aún no tiene categoría)",
          "Tarjetas con nombre, duración y precio",
          "Seleccionar uno o varios servicios y continuar a Agendar cita",
          "Datos: GET /api/servicios (solo los activos)",
        ]}
      />
    </>
  );
}
