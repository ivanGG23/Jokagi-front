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
