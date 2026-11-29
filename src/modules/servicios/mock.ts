// =====================================================================
//  DATOS DE PRUEBA (temporal): catálogo de servicios
//  Cuando exista la API se reemplaza por GET /api/servicios
//  (que solo devuelve los servicios activos) y este archivo se borra.
// =====================================================================
import type { Servicio } from "./types";

export const serviciosDePrueba: Servicio[] = [
  { id_servicio: 1, nombre_servicio: "Corte dama diseño & estilizado", duracion_minutos: 45, precio: 550, activo: true },
  { id_servicio: 2, nombre_servicio: "Aplicación de tinte & baño gloss", duracion_minutos: 120, precio: 1000, activo: true },
  { id_servicio: 3, nombre_servicio: "Tratamiento hidratación profunda", duracion_minutos: 60, precio: 780, activo: true },
  { id_servicio: 4, nombre_servicio: "Manicure rusa", duracion_minutos: 90, precio: 1200, activo: true },
  { id_servicio: 5, nombre_servicio: "Perfilado de cejas & diseño", duracion_minutos: 30, precio: 490, activo: true },
  { id_servicio: 6, nombre_servicio: "Peinado de evento", duracion_minutos: 60, precio: 650, activo: true },
];

// Datos de prueba (los del Figma). TEMPORAL: se borra cuando el backend esté listo.
export const SERVICIOS_MOCK: Servicio[] = [
  { id_servicio: 1, nombre_servicio: "Corte dama diseño & estilizado", duracion_minutos: 45, precio: 550, activo: true },
  { id_servicio: 2, nombre_servicio: "Aplicación de tinte & baño gloss", duracion_minutos: 120, precio: 1200, activo: true },
  { id_servicio: 3, nombre_servicio: "Peinado social y moldeado", duracion_minutos: 60, precio: 550, activo: true },
  { id_servicio: 4, nombre_servicio: "Manicure spa esencial", duracion_minutos: 45, precio: 320, activo: true },
  { id_servicio: 5, nombre_servicio: "Tratamiento hidratación botánica", duracion_minutos: 40, precio: 680, activo: true },
  { id_servicio: 6, nombre_servicio: "Perfilado de cejas con henna", duracion_minutos: 30, precio: 380, activo: false },
];
