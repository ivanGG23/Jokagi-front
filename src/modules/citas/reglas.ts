// Reglas de negocio de citas para mostrar en pantalla.
// La regla definitiva la aplican el backend y PostgreSQL (trigger y funciones);
// aquí solo se usan para que la pantalla avise antes de mandar nada.
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { minutosEntre } from "@/shared/utils/formato";
import type { CitaDetalle, SeleccionCita } from "./types";

// ---------------------------------------------------------------------
// Servicios y bloques
// ---------------------------------------------------------------------

/** Suma de duración y precio de varios servicios */
export function totalesDeServicios(servicios: Servicio[]) {
  return {
    duracion: servicios.reduce((total, s) => total + s.duracion_minutos, 0),
    precio: servicios.reduce((total, s) => total + Number(s.precio), 0),
  };
}

/** Minutos que dura un bloque de horario */
export function duracionBloque(bloque: BloqueDisponibilidad): number {
  return minutosEntre(bloque.hora_inicio, bloque.hora_fin);
}

/** ¿Los servicios caben dentro del bloque? */
export function cabeEnBloque(bloque: BloqueDisponibilidad, duracionRequerida: number): boolean {
  return duracionBloque(bloque) >= duracionRequerida;
}

/** ¿El bloque está libre y alcanza para los servicios? */
export function sePuedeReservar(bloque: BloqueDisponibilidad, duracionRequerida: number): boolean {
  return bloque.estado === "disponible" && cabeEnBloque(bloque, duracionRequerida);
}

/** El bloque que mejor se ajusta (el que deja menos tiempo libre) */
export function bloqueRecomendado(
  bloques: BloqueDisponibilidad[],
  duracionRequerida: number,
): BloqueDisponibilidad | undefined {
  return bloques
    .filter((b) => sePuedeReservar(b, duracionRequerida))
    .sort((a, b) => duracionBloque(a) - duracionBloque(b) || a.hora_inicio.localeCompare(b.hora_inicio))[0];
}

/**
 * Agrega o quita un servicio de la selección.
 * Si el horario elegido ya no alcanza para los servicios nuevos, se quita.
 */
export function alternarServicio(
  seleccion: SeleccionCita,
  idServicio: number,
  servicios: Servicio[],
  bloques: BloqueDisponibilidad[],
): SeleccionCita {
  const lista = seleccion.servicios.includes(idServicio)
    ? seleccion.servicios.filter((id) => id !== idServicio)
    : [...seleccion.servicios, idServicio];

  const { duracion } = totalesDeServicios(servicios.filter((s) => lista.includes(s.id_servicio)));
  const bloque = bloques.find((b) => b.id_disponibilidad === seleccion.idDisponibilidad);
  const sigueSirviendo = bloque !== undefined && sePuedeReservar(bloque, duracion);

  return { ...seleccion, servicios: lista, idDisponibilidad: sigueSirviendo ? seleccion.idDisponibilidad : null };
}

// ---------------------------------------------------------------------
// Citas
// ---------------------------------------------------------------------

/** Código visible de la cita: 21 -> "#JKG-0021" */
export function codigoCita(idCita: number): string {
  return `#JKG-${String(idCita).padStart(4, "0")}`;
}

const momento = (c: CitaDetalle) => c.bloque.fecha + c.bloque.hora_inicio;

/**
 * Separa las citas de un cliente:
 * - próximas: pendientes y confirmadas, de la más cercana a la más lejana;
 * - historial: completadas y canceladas, de la más reciente a la más antigua.
 */
export function separarCitas(citas: CitaDetalle[]) {
  return {
    proximas: citas
      .filter((c) => c.estado === "pendiente" || c.estado === "confirmada")
      .sort((a, b) => momento(a).localeCompare(momento(b))),
    historial: citas
      .filter((c) => c.estado === "completada" || c.estado === "cancelada")
      .sort((a, b) => momento(b).localeCompare(momento(a))),
  };
}
