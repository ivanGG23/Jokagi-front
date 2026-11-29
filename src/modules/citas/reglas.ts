// Reglas de negocio de citas para mostrar en pantalla.
// La regla definitiva la aplican el backend y PostgreSQL (trigger y funciones);
// aquí solo se usan para que la pantalla avise antes de mandar nada.
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";
import { minutosEntre } from "@/shared/utils/formato";
import type { CitaDetalle, EstadoCita, SeleccionCita } from "./types";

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

// ---------------------------------------------------------------------
// Agenda de la estilista
// ---------------------------------------------------------------------

/** Citas de un día, ordenadas por hora */
export function citasDelDia<T extends CitaDetalle>(citas: T[], fecha: string): T[] {
  return citas.filter((c) => c.bloque.fecha === fecha).sort((a, b) => momento(a).localeCompare(momento(b)));
}

/** Números de las tarjetas de la agenda (las canceladas no cuentan) */
export function resumenDia(citas: CitaDetalle[]) {
  const activas = citas.filter((c) => c.estado !== "cancelada");
  return {
    citas: activas.length,
    porConfirmar: activas.filter((c) => c.estado === "pendiente").length,
    ingreso: activas.reduce((total, c) => total + totalesDeServicios(c.servicios).precio, 0),
  };
}

/**
 * Primer día con horarios a partir de "desde" (incluido), o null si no hay.
 * Sirve para abrir la agenda en el próximo día con trabajo.
 */
export function proximoDiaConHorarios(bloques: BloqueDisponibilidad[], desde: string): string | null {
  const fechas = bloques.map((b) => b.fecha).filter((f) => f >= desde).sort();
  return fechas[0] ?? null;
}

/** Un renglón de la agenda: un bloque con su cita, o un bloque libre */
export type RenglonAgenda<T extends CitaDetalle> =
  | { tipo: "cita"; bloque: BloqueDisponibilidad; cita: T }
  | { tipo: "libre"; bloque: BloqueDisponibilidad };

/**
 * Arma la agenda de un día: todos los bloques en orden de hora.
 * Si un bloque tiene una cita activa, el renglón es la cita; si no, es "libre".
 * Las canceladas van aparte (su bloque vuelve a quedar libre).
 */
export function agendaDelDia<T extends CitaDetalle>(bloques: BloqueDisponibilidad[], citas: T[], fecha: string) {
  const delDia = citasDelDia(citas, fecha);
  const activas = delDia.filter((c) => c.estado !== "cancelada");

  const renglones: RenglonAgenda<T>[] = bloques
    .filter((b) => b.fecha === fecha)
    .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio))
    .map((bloque) => {
      const cita = activas.find((c) => c.bloque.id_disponibilidad === bloque.id_disponibilidad);
      return cita ? { tipo: "cita", bloque, cita } : { tipo: "libre", bloque };
    });

  return { renglones, canceladas: delDia.filter((c) => c.estado === "cancelada") };
}

/**
 * Siguiente paso de una cita en manos de la estilista:
 * pendiente -> confirmada -> completada. Las demás ya no cambian.
 */
export function siguienteEstado(estado: EstadoCita): EstadoCita | null {
  if (estado === "pendiente") return "confirmada";
  if (estado === "confirmada") return "completada";
  return null;
}

// ---------------------------------------------------------------------
// Agenda general (admin)
// ---------------------------------------------------------------------

/**
 * Resumen del día de UNA estilista a partir de sus bloques:
 * turno (primera entrada y última salida) y porcentaje de tiempo con cita activa.
 * Devuelve null si ese día no tiene bloques.
 */
export function turnoDelDia(bloques: BloqueDisponibilidad[], idsOcupados: Set<number>) {
  if (bloques.length === 0) return null;

  const total = bloques.reduce((suma, b) => suma + duracionBloque(b), 0);
  const ocupados = bloques.filter((b) => idsOcupados.has(b.id_disponibilidad));
  const minutosOcupados = ocupados.reduce((suma, b) => suma + duracionBloque(b), 0);

  return {
    inicio: bloques.map((b) => b.hora_inicio).sort()[0],
    fin: bloques.map((b) => b.hora_fin).sort().at(-1)!,
    citas: ocupados.length,
    porcentaje: Math.round((minutosOcupados / total) * 100),
  };
}

/**
 * Horarios donde se puede agendar una cita: bloques de esa estilista en esa fecha,
 * sin cita activa, donde quepa el servicio y que todavía no hayan empezado.
 * "ahora" es "AAAA-MM-DDHH:MM:SS".
 */
export function horariosLibres(
  bloques: BloqueDisponibilidad[],
  citas: CitaDetalle[],
  idEstilista: number,
  fecha: string,
  duracion: number,
  ahora: string,
): BloqueDisponibilidad[] {
  const ocupados = new Set(
    citas.filter((c) => c.estado !== "cancelada").map((c) => c.bloque.id_disponibilidad),
  );
  return bloques
    .filter(
      (b) =>
        b.id_estilista === idEstilista &&
        b.fecha === fecha &&
        !ocupados.has(b.id_disponibilidad) &&
        cabeEnBloque(b, duracion) &&
        b.fecha + b.hora_inicio > ahora,
    )
    .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
}