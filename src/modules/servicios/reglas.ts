
import type { Servicio } from "./types";

// ==========================================
// CONFIGURACIONES GENERALES
// ==========================================

export const LIMITES = {
  nombreMax: 100,
  duracionMin: 1,
  duracionMax: 600,
};

// ==========================================
// TIPOS PARA SERVICIOS
// ==========================================

export type ErroresServicio = Partial<
  Record<"nombre" | "duracion" | "precio", string>
>;

interface CamposServicio {
  nombre: string;
  duracion: string;
  precio: string;
}

// ==========================================
// FUNCIONES GENERALES
// ==========================================

/**
 * Quita acentos, convierte a minúsculas
 * y elimina espacios al inicio y al final.
 */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// ==========================================
// VALIDACIÓN DE SERVICIOS
// ==========================================

export function validarServicio({
  nombre,
  duracion,
  precio,
}: CamposServicio): ErroresServicio {
  const errores: ErroresServicio = {};

  // Validación del nombre
  if (!nombre.trim()) {
    errores.nombre = "El nombre es obligatorio";
  } else if (nombre.trim().length > LIMITES.nombreMax) {
    errores.nombre = `Máximo ${LIMITES.nombreMax} caracteres`;
  }

  // Validación de duración
  if (!/^\d{1,3}$/.test(duracion.trim())) {
    errores.duracion =
      "Escribe la duración en minutos (número entero)";
  } else {
    const minutos = Number(duracion);

    if (
      minutos < LIMITES.duracionMin ||
      minutos > LIMITES.duracionMax
    ) {
      errores.duracion =
        `Debe estar entre ${LIMITES.duracionMin} y ${LIMITES.duracionMax} minutos`;
    }
  }

  // Validación del precio
  if (!/^\d{1,6}([.,]\d{1,2})?$/.test(precio.trim())) {
    errores.precio =
      "Escribe un precio válido, por ejemplo 550 o 550.50";
  }

  return errores;
}

// ==========================================
// CONVERSIÓN DE DATOS
// ==========================================

/** "550,50" -> 550.5 */
export function precioANumero(texto: string): number {
  return Number(texto.trim().replace(",", "."));
}

// ==========================================
// BÚSQUEDA Y FILTRADO DE SERVICIOS
// ==========================================

/** Filtra servicios ignorando mayúsculas y acentos. */
export function filtrarServicios(
  servicios: Servicio[],
  busqueda: string
): Servicio[] {
  const buscado = normalizar(busqueda);

  if (!buscado) return servicios;

  return servicios.filter((s) =>
    normalizar(s.nombre_servicio).includes(buscado)
  );
}

/**
 * Lee los IDs de la URL ("1,3") y devuelve únicamente
 * los que existen en el catálogo.
 */
export function idsDesdeTexto(
  texto: string | undefined,
  servicios: Servicio[]
): number[] {
  if (!texto) return [];

  const existentes = new Set(
    servicios.map((s) => s.id_servicio)
  );

  const ids = texto
    .split(",")
    .map((valor) => valor.trim())
    .filter((valor) => /^\d+$/.test(valor))
    .map(Number)
    .filter((id) => id > 0 && existentes.has(id));

  return [...new Set(ids)];
}

// ==========================================
// ESTADÍSTICAS DE SERVICIOS
// ==========================================

/** Calcula la duración promedio de los servicios. */
export function duracionPromedio(
  servicios: Servicio[]
): number {
  if (servicios.length === 0) return 0;

  return Math.round(
    servicios.reduce(
      (suma, s) => suma + s.duracion_minutos,
      0
    ) / servicios.length
  );
}

/** Calcula el precio promedio de los servicios. */
export function precioPromedio(
  servicios: Servicio[]
): number {
  if (servicios.length === 0) return 0;

  return Math.round(
    servicios.reduce(
      (suma, s) => suma + s.precio,
      0
    ) / servicios.length
  );
}
