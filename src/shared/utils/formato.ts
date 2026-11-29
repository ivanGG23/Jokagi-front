/** 550 -> "$550 MXN"; 1200 -> "$1,200 MXN". Acepta string porque la API puede mandar NUMERIC como texto. */
export function formatearPrecio(valor: number | string): string {
  const n = Number(valor);
  return `$${n.toLocaleString("es-MX", { maximumFractionDigits: 2 })} MXN`;
}

/** 45 -> "45 min" */
export function formatearDuracion(minutos: number): string {
  return `${minutos} min`;
}

/** "09:30:00" -> "09:30" (formato de 24 horas) */
export function formatearHora(hora: string): string {
  return hora.slice(0, 5);
}

// ---------------------------------------------------------------------
// Fechas y duraciones (pantallas del cliente)
// Las fechas llegan como texto "AAAA-MM-DD" (tipo DATE de PostgreSQL) y las
// horas como "HH:MM:SS"; se trabajan como texto para evitar desfases de zona horaria.
// ---------------------------------------------------------------------

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
export const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/** 165 -> "2h 45m" · 45 -> "45m" · 120 -> "2h" */
export function formatearHorasMinutos(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** "10:30:00" o "10:30" -> 630 */
export function horaAMinutos(hora: string): number {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** Minutos entre dos horas: ("10:00:00", "12:45:00") -> 165 */
export function minutosEntre(inicio: string, fin: string): number {
  return horaAMinutos(fin) - horaAMinutos(inicio);
}

/** "2026-12-03" -> Date local (sin desfase de zona horaria) */
export function fechaDesdeTexto(fecha: string): Date {
  const [a, m, d] = fecha.slice(0, 10).split("-").map(Number);
  return new Date(a, m - 1, d);
}

/** Date -> "2026-12-03" */
export function fechaATexto(fecha: Date): string {
  const a = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${a}-${m}-${d}`;
}

/** "2026-12-03" -> "Jueves 3 de Diciembre, 2026" */
export function formatearFechaLarga(fecha: string): string {
  const f = fechaDesdeTexto(fecha);
  return `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}, ${f.getFullYear()}`;
}

/** "2026-12-03" -> "Jueves 3 de Diciembre" */
export function formatearFechaCorta(fecha: string): string {
  const f = fechaDesdeTexto(fecha);
  return `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}`;
}

/** "2026-12-03" -> "3 de Diciembre" */
export function formatearDiaMes(fecha: string): string {
  const f = fechaDesdeTexto(fecha);
  return `${f.getDate()} de ${MESES[f.getMonth()]}`;
}
