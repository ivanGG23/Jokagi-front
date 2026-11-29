import { connection } from "next/server";
import { listarDisponibilidad, listarEstilistas } from "@/modules/citas/api";
import type { Estilista } from "@/modules/citas/types";
import { AgendarWizard } from "@/modules/citas/ui/agendar/AgendarWizard";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { listarServiciosActivos } from "@/modules/servicios/api";
import { idsDesdeTexto } from "@/modules/servicios/reglas";
import type { Servicio } from "@/modules/servicios/types";
import { fechaATexto } from "@/shared/utils/formato";

interface Props {
  // En Next 16 los parámetros de la URL llegan como promesa: hay que esperarlos con await
  searchParams: Promise<{ servicios?: string }>;
}

export default async function PaginaAgendar({ searchParams }: Props) {
  await connection();
  const { servicios } = await searchParams; // /cliente/agendar?servicios=1,3 -> "1,3"

  let catalogo: Servicio[];
  let estilistas: Estilista[];
  let bloques: BloqueDisponibilidad[];
  try {
    // Las tres peticiones van al mismo tiempo; solo se piden horarios de hoy en adelante
    [catalogo, estilistas, bloques] = await Promise.all([
      listarServiciosActivos(),
      listarEstilistas(),
      listarDisponibilidad(fechaATexto(new Date())),
    ]);
  } catch {
    return <p role="alert" className="rounded-xl bg-crema p-6 text-sm text-gris">No pudimos cargar los servicios para tu reserva. Recarga la página e inténtalo de nuevo.</p>;
  }
  const serviciosIniciales = idsDesdeTexto(servicios, catalogo);

  return (
    <AgendarWizard
      servicios={catalogo}
      estilistas={estilistas}
      bloquesIniciales={bloques}
      serviciosIniciales={serviciosIniciales}
    />
  );
}
