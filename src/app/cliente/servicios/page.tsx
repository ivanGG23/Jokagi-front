import { connection } from "next/server";
import { listarServiciosActivos } from "@/modules/servicios/api";
import type { Servicio } from "@/modules/servicios/types";
import { CatalogoServicios } from "@/modules/servicios/ui/CatalogoServicios";
import { EncabezadoSeccion } from "@/shared/ui/EncabezadoSeccion";

export default async function PaginaCatalogoServicios() {
  // Los servicios se piden en cada visita (no al compilar), para que siempre estén al día
  await connection();

  let servicios: Servicio[] = [];
  let error: string | null = null;
  try {
    servicios = await listarServiciosActivos(); // GET /api/servicios (o el mock, según .env.local)
  } catch {
    error = "No pudimos cargar el catálogo. Intenta de nuevo en unos minutos.";
  }

  return (
    <>
      <EncabezadoSeccion
        etiqueta="Catálogo"
        titulo="Nuestros servicios"
        descripcion="Explora los tratamientos, compara duración y precio, y elige uno o varios para tu visita."
      />
      {error ? (
        <p className="rounded-2xl bg-peligro-suave p-6 text-center text-sm font-semibold text-peligro-texto">{error}</p>
      ) : (
        <CatalogoServicios servicios={servicios} />
      )}
    </>
  );
}
