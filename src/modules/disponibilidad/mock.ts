// =====================================================================
//  DATOS DE PRUEBA (temporal): estilista con la sesión iniciada
//  Cuando exista el login, la estilista vendrá de la sesión, sus bloques
//  de GET /api/disponibilidad?estilista=<id> y sus citas de
//  GET /api/citas?estilista=<id>. Este archivo se borra.
// =====================================================================
import { bloquesDePrueba, citasAgendaDePrueba, estilistasDePrueba } from "@/modules/citas/mock";

/** La estilista que "inició sesión" (Camila Morales) */
export const estilistaActual = estilistasDePrueba[0];

/** Sus citas (todas las de la agenda de prueba son de Camila) */
export const misCitasDePrueba = citasAgendaDePrueba;

// Un bloque con una cita activa está reservado (en la BD lo marca agendar_cita())
const ocupados = new Set(
  misCitasDePrueba.filter((c) => c.estado !== "cancelada").map((c) => c.bloque.id_disponibilidad),
);

/** Solo los bloques de esa estilista */
export const misBloquesDePrueba = bloquesDePrueba
  .filter((b) => b.id_estilista === estilistaActual.id_estilista)
  .map((b) => (ocupados.has(b.id_disponibilidad) ? { ...b, estado: "reservado" as const } : b));
