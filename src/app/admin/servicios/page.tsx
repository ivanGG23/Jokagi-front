import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
import { Marcador } from "@/shared/ui/Marcador";

export default function PaginaServicios() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Administración Jokagi"
        titulo="Catálogo y Gestión de Servicios"
        descripcion="Administra la oferta del salón, los tiempos de atención y los precios."
      />
      <Marcador
        pendientes={[
          "Buscador por nombre y botón Agregar servicio",
          "Tabla: nombre, duración, precio y acción Editar",
          "Modal de crear / editar con casilla Activo (los servicios se desactivan, no se borran)",
          "Datos: tabla servicio (requiere la columna activo)",
        ]}
      />
    </>
  );
}
