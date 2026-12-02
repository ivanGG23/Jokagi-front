// Llamadas al backend de la disponibilidad de la estilista.
// Con NEXT_PUBLIC_USAR_MOCK distinto de "false" se usan los datos de prueba (mock.ts).
import { api } from "@/shared/api/cliente";
import { estilistaActual, misBloquesDePrueba } from "./mock";
import type { BloqueNuevo } from "./reglas";
import type { BloqueDisponibilidad } from "./types";

const USAR_MOCK = process.env.NEXT_PUBLIC_USAR_MOCK !== "false";

/** GET /api/disponibilidad?estilista=<id>&desde=AAAA-MM-DD  ·  libres y reservados desde esa fecha */
export async function listarMisBloques(idEstilista: number, desde: string): Promise<BloqueDisponibilidad[]> {
  if (USAR_MOCK) return misBloquesDePrueba;
  return api<BloqueDisponibilidad[]>(`/disponibilidad?estilista=${idEstilista}&desde=${encodeURIComponent(desde)}`);
}

export interface RespuestaCrearBloques {
  mensaje: string;
  bloques: BloqueDisponibilidad[];
}

/** POST /api/disponibilidad  ·  crea varios bloques a la vez: o se crean todos o ninguno */
export async function crearBloques(bloques: BloqueNuevo[]): Promise<RespuestaCrearBloques> {
  if (USAR_MOCK) {
    let id = Date.now();
    return {
      mensaje: "Bloques de prueba",
      bloques: bloques.map((b) => ({
        ...b,
        id_disponibilidad: id++,
        id_estilista: estilistaActual.id_estilista,
        estado: "disponible" as const,
      })),
    };
  }
  return api<RespuestaCrearBloques>("/disponibilidad", { method: "POST", body: JSON.stringify({ bloques }) });
}

/** DELETE /api/disponibilidad/:id  ·  solo un bloque propio y libre */
export async function borrarBloque(id: number): Promise<{ mensaje: string; id_disponibilidad: number }> {
  if (USAR_MOCK) return { mensaje: "Bloque borrado (prueba)", id_disponibilidad: id };
  return api<{ mensaje: string; id_disponibilidad: number }>(`/disponibilidad/${id}`, { method: "DELETE" });
}
