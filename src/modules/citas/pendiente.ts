// Citas por confirmar de la estilista en todos los días.
// "Mi agenda" muestra un solo día a la vez; esto sirve para avisar de lo que está en otras fechas.
import type { CitaDetalle } from "./types";

const momento = (c: CitaDetalle) => c.bloque.fecha + c.bloque.hora_inicio;

/** Citas pendientes de cualquier fecha, de la más próxima a la más lejana (las pasadas primero). */
export function citasPorConfirmar<T extends CitaDetalle>(citas: T[]): T[] {
  return citas.filter((c) => c.estado === "pendiente").sort((a, b) => momento(a).localeCompare(momento(b)));
}