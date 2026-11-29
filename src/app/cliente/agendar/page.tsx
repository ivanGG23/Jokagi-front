import { AgendarWizard } from "@/modules/citas/ui/agendar/AgendarWizard";
import { idsDesdeTexto } from "@/modules/servicios/reglas";
import { connection } from "next/server";
import { listarServiciosActivos } from "@/modules/servicios/api";
import type { Servicio } from "@/modules/servicios/types";
// TODO backend: reemplazar GET /api/estilistas y GET /api/disponibilidad.
import { bloquesDePrueba, estilistasDePrueba } from "@/modules/citas/mock";

interface Props {
  // En Next 16 los parámetros de la URL llegan como promesa: hay que esperarlos con await
  searchParams: Promise<{ servicios?: string }>;
}

export default async function PaginaAgendar({ searchParams }: Props) {
  await connection();
  const { servicios } = await searchParams; // /cliente/agendar?servicios=1,3 -> "1,3"
  let catalogo: Servicio[];
  try {
    catalogo = await listarServiciosActivos();
  } catch {
    return <p role="alert" className="rounded-xl bg-crema p-6 text-sm text-gris">No pudimos cargar los servicios para tu reserva. Recarga la página e inténtalo de nuevo.</p>;
  }
  const serviciosIniciales = idsDesdeTexto(servicios, catalogo);

  return (
    <AgendarWizard
      servicios={catalogo}
      estilistas={estilistasDePrueba}
      bloques={bloquesDePrueba}
      serviciosIniciales={serviciosIniciales}
    />
  );
}
