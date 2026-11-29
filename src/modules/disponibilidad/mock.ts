// =====================================================================
//  DATOS DE PRUEBA (temporal): estilista con la sesión iniciada
//  Cuando exista el login, la estilista vendrá de la sesión y sus
//  bloques de GET /api/disponibilidad?estilista=<id>. Este archivo se borra.
// =====================================================================
import { bloquesDePrueba, estilistasDePrueba } from "@/modules/citas/mock";

/** La estilista que "inició sesión" (Camila Morales) */
export const estilistaActual = estilistasDePrueba[0];

/** Solo los bloques de esa estilista */
export const misBloquesDePrueba = bloquesDePrueba.filter((b) => b.id_estilista === estilistaActual.id_estilista);
