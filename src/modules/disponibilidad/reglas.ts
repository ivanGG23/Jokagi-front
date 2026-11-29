// Reglas de la disponibilidad de la estilista.
import type { BloqueDisponibilidad } from "./types";
import { fechaATexto, fechaDesdeTexto, horaAMinutos, minutosEntre } from "@/shared/utils/formato";

/** Ordena por fecha y hora, y agrupa los bloques por día: [{ fecha, bloques }] */
export function agruparPorFecha(bloques: BloqueDisponibilidad[]) {
  const ordenados = [...bloques].sort((a, b) =>
    (a.fecha + a.hora_inicio).localeCompare(b.fecha + b.hora_inicio),
  );
  const grupos = new Map<string, BloqueDisponibilidad[]>();
  for (const b of ordenados) {
    grupos.set(b.fecha, [...(grupos.get(b.fecha) ?? []), b]);
  }
  return [...grupos].map(([fecha, lista]) => ({ fecha, bloques: lista }));
}

/** Números para las tarjetas de arriba */
export function resumenBloques(bloques: BloqueDisponibilidad[]) {
  const libres = bloques.filter((b) => b.estado === "disponible");
  return {
    libres: libres.length,
    reservados: bloques.length - libres.length,
    minutosLibres: libres.reduce((total, b) => total + minutosEntre(b.hora_inicio, b.hora_fin), 0),
  };
}

// ---------------------------------------------------------------------
// Crear varios bloques a la vez
// ---------------------------------------------------------------------

/** Lo que la estilista llena en el formulario "Crear horarios" */
export interface DatosGenerador {
  desde: string; // "2026-12-01"
  hasta: string; // "2026-12-15"
  dias: number[]; // días de la semana: 0 = domingo, 1 = lunes ... 6 = sábado
  horaInicio: string; // "09:00"
  horaFin: string; // "14:00"
  duracion: number; // minutos de cada bloque; 0 = un solo bloque con todo el horario
}

/** Un bloque nuevo, todavía sin id (el id lo pone la base de datos) */
export type BloqueNuevo = Pick<BloqueDisponibilidad, "fecha" | "hora_inicio" | "hora_fin">;

export const MAXIMO_BLOQUES = 200; // para no crear cientos por error

/** Revisa el formulario. Devuelve el mensaje del primer problema, o null si todo está bien. */
export function validarGenerador(datos: DatosGenerador, hoy: string): string | null {
  if (!datos.desde || !datos.hasta) return "Elige la fecha de inicio y de fin.";
  if (datos.desde < hoy) return "La fecha de inicio no puede ser anterior a hoy.";
  if (datos.hasta < datos.desde) return "La fecha de fin debe ser igual o posterior a la de inicio.";
  if (datos.dias.length === 0) return "Elige al menos un día de la semana.";
  if (!datos.horaInicio || !datos.horaFin) return "Elige la hora de inicio y de fin.";
  const jornada = minutosEntre(datos.horaInicio, datos.horaFin);
  if (jornada <= 0) return "La hora de fin debe ser posterior a la de inicio.";
  if (datos.duracion > jornada) return "La duración del bloque es mayor que el horario elegido.";
  return null;
}

/** "09:00" + 90 -> "10:30:00" */
function sumarMinutos(hora: string, minutos: number): string {
  const total = horaAMinutos(hora) + minutos;
  const h = String(Math.floor(total / 60)).padStart(2, "0");
  const m = String(total % 60).padStart(2, "0");
  return `${h}:${m}:00`;
}

/** Arma todos los bloques del formulario (sin revisar si chocan con los que ya existen) */
export function generarBloques(datos: DatosGenerador): BloqueNuevo[] {
  const nuevos: BloqueNuevo[] = [];
  const jornada = minutosEntre(datos.horaInicio, datos.horaFin);
  const duracion = datos.duracion === 0 ? jornada : datos.duracion;

  const dia = fechaDesdeTexto(datos.desde);
  const fin = fechaDesdeTexto(datos.hasta);
  for (; dia <= fin; dia.setDate(dia.getDate() + 1)) {
    if (!datos.dias.includes(dia.getDay())) continue;
    const fecha = fechaATexto(dia);
    // Se cortan bloques seguidos mientras quepan completos en el horario
    for (let inicio = 0; inicio + duracion <= jornada; inicio += duracion) {
      nuevos.push({
        fecha,
        hora_inicio: sumarMinutos(datos.horaInicio, inicio),
        hora_fin: sumarMinutos(datos.horaInicio, inicio + duracion),
      });
    }
  }
  return nuevos;
}

/** ¿Dos bloques del mismo día se enciman? (10:00–12:00 y 11:00–13:00 sí; 10:00–12:00 y 12:00–13:00 no) */
export function seTraslapan(a: BloqueNuevo, b: BloqueNuevo): boolean {
  return a.fecha === b.fecha && a.hora_inicio < b.hora_fin && b.hora_inicio < a.hora_fin;
}

/** Separa los bloques nuevos en los que se pueden crear y los que chocan con los existentes */
export function separarTraslapes(nuevos: BloqueNuevo[], existentes: BloqueNuevo[]) {
  const validos = nuevos.filter((n) => !existentes.some((e) => seTraslapan(n, e)));
  return { validos, omitidos: nuevos.length - validos.length };
}
