// Llamadas al backend del módulo de citas (y lo que necesita Agendar).
// Con NEXT_PUBLIC_USAR_MOCK distinto de "false" se usan los datos de prueba (mock.ts).
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { misBloquesDePrueba, misCitasDePrueba } from "@/modules/disponibilidad/mock";
import { api } from "@/shared/api/cliente";
import { bloquesDePrueba, citasDePrueba, estilistasDePrueba } from "./mock";
import type { CitaAgenda, CitaDetalle, EstadoCita, Estilista, SeleccionCita } from "./types";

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

/** GET /api/citas/mias  ·  las citas del cliente con sesión (el id sale del token) */
export async function listarMisCitas(): Promise<CitaDetalle[]> {
  if (USAR_MOCK) return citasDePrueba;
  return api<CitaDetalle[]>("/citas/mias");
}

export interface RespuestaCambioEstado {
  mensaje: string;
  id_cita: number;
  estado: EstadoCita;
}

/** PATCH /api/citas/:id  ·  confirmar, completar o cancelar (el backend revisa quién puede qué) */
export async function cambiarEstadoCita(
  idCita: number,
  estado: "confirmada" | "completada" | "cancelada",
): Promise<RespuestaCambioEstado> {
  if (USAR_MOCK) return { mensaje: `Cita ${estado} (prueba)`, id_cita: idCita, estado };
  return api<RespuestaCambioEstado>(`/citas/${idCita}`, { method: "PATCH", body: JSON.stringify({ estado }) });
}

/** Cancelar libera el horario en la BD */
export function cancelarCita(idCita: number): Promise<RespuestaCambioEstado> {
  return cambiarEstadoCita(idCita, "cancelada");
}

/** GET /api/citas  ·  la estilista recibe solo SU agenda (lo decide el backend con el token) */
export async function listarAgenda(): Promise<CitaAgenda[]> {
  if (USAR_MOCK) return misCitasDePrueba;
  return api<CitaAgenda[]>("/citas");
}

/** GET /api/disponibilidad?estilista=<id>  ·  horarios de una estilista (libres y reservados) */
export async function listarHorariosDe(idEstilista: number): Promise<BloqueDisponibilidad[]> {
  if (USAR_MOCK) return misBloquesDePrueba;
  return api<BloqueDisponibilidad[]>(`/disponibilidad?estilista=${idEstilista}`);
}
