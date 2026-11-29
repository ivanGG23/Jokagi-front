// Llamadas al backend del módulo de citas (y lo que necesita Agendar).
// Con NEXT_PUBLIC_USAR_MOCK distinto de "false" se usan los datos de prueba (mock.ts).
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { api } from "@/shared/api/cliente";
import { bloquesDePrueba, estilistasDePrueba } from "./mock";
import type { Estilista, SeleccionCita } from "./types";

const USAR_MOCK = process.env.NEXT_PUBLIC_USAR_MOCK !== "false";

/** GET /api/estilistas */
export async function listarEstilistas(): Promise<Estilista[]> {
  if (USAR_MOCK) return estilistasDePrueba;
  return api<Estilista[]>("/estilistas");
}

/** GET /api/disponibilidad?desde=AAAA-MM-DD  (bloques de todas las estilistas desde esa fecha) */
export async function listarDisponibilidad(desde: string): Promise<BloqueDisponibilidad[]> {
  if (USAR_MOCK) return bloquesDePrueba;
  return api<BloqueDisponibilidad[]>(`/disponibilidad?desde=${encodeURIComponent(desde)}`);
}

export interface RespuestaAgendar {
  mensaje: string;
  id_cita: number;
}

/** POST /api/citas  ·  el backend ejecuta agendar_cita() en la BD */
export async function agendarCita(sel: SeleccionCita): Promise<RespuestaAgendar> {
  if (USAR_MOCK) return { mensaje: "Cita de prueba", id_cita: 0 };
  return api<RespuestaAgendar>("/citas", {
    method: "POST",
    body: JSON.stringify({ id_disponibilidad: sel.idDisponibilidad, servicios: sel.servicios }),
  });
}
