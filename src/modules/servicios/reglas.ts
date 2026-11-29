// Reglas del catálogo de servicios.
import type { Servicio } from "./types";

/** "Aplicación de TINTE" -> "aplicacion de tinte" (sin acentos y en minúsculas) */
function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

/** Servicios cuyo nombre contiene el texto buscado (sin importar mayúsculas ni acentos) */
export function filtrarServicios(servicios: Servicio[], busqueda: string): Servicio[] {
  const texto = normalizar(busqueda);
  if (!texto) return servicios;
  return servicios.filter((s) => normalizar(s.nombre_servicio).includes(texto));
}

/**
 * Lee los servicios que llegan en la URL ("1,3") y devuelve solo los ids que existen.
 * Ignora basura como "abc", ids repetidos o servicios que ya no están en el catálogo.
 */
export function idsDesdeTexto(texto: string | undefined, servicios: Servicio[]): number[] {
  if (!texto) return [];
  const existentes = new Set(servicios.map((s) => s.id_servicio));
  const ids = texto.split(",").map(Number).filter((id) => existentes.has(id));
  return [...new Set(ids)];
}
