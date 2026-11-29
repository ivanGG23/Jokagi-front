import { CatalogoServicios } from "@/modules/servicios/ui/CatalogoServicios";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";
// TODO backend: reemplazar por GET /api/servicios (solo los activos)
import { serviciosDePrueba } from "@/modules/servicios/mock";

export default function PaginaCatalogoServicios() {
  return (
    <>
      <EncabezadoSeccion
        etiqueta="Catálogo"
        titulo="Nuestros servicios"
        descripcion="Explora los tratamientos, compara duración y precio, y elige uno o varios para tu visita."
      />
      <CatalogoServicios servicios={serviciosDePrueba} />
    </>
  );
}
