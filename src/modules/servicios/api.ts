import { api, ErrorApi } from "@/shared/api/cliente";
import { SERVICIOS_MOCK, serviciosDePrueba } from "./mock";
import type { DatosServicio, Servicio } from "./types";

// Mientras no exista el backend se trabaja con datos de prueba (mock.ts).
// Cuando esté listo: NEXT_PUBLIC_USAR_MOCK=false en .env.local y se borra el bloque mock.
const USAR_MOCK = process.env.NEXT_PUBLIC_USAR_MOCK !== "false";

// ---------- bloque mock (temporal) ----------
let almacen: Servicio[] = [...SERVICIOS_MOCK]; // en memoria: al recargar la página vuelve al inicio
const pausa = (ms = 300) => new Promise((resolver) => setTimeout(resolver, ms));
const clave = (nombre: string) => nombre.trim().toLowerCase();

function validarDuplicado(nombre: string, idActual?: number) {
  const repetido = almacen.some((s) => s.id_servicio !== idActual && clave(s.nombre_servicio) === clave(nombre));
  if (repetido) throw new ErrorApi("Ya existe un servicio con ese nombre", 409);
}
// --------------------------------------------

/** Catálogo del cliente: solo los servicios activos (GET /api/servicios). */
export async function listarServiciosActivos(): Promise<Servicio[]> {
  if (USAR_MOCK) return serviciosDePrueba.filter((s) => s.activo);
  return api<Servicio[]>("/servicios");
}

/** El administrador ve todos los servicios, también los inactivos. */
export async function listarServicios(): Promise<Servicio[]> {
  if (USAR_MOCK) {
    await pausa();
    return [...almacen];
  }
  return api<Servicio[]>("/servicios?incluirInactivos=true");
}

export async function crearServicio(datos: DatosServicio): Promise<Servicio> {
  if (USAR_MOCK) {
    await pausa();
    validarDuplicado(datos.nombre_servicio);
    const id = Math.max(0, ...almacen.map((s) => s.id_servicio)) + 1;
    const nuevo = { ...datos, id_servicio: id };
    almacen = [...almacen, nuevo];
    return nuevo;
  }
  return api<Servicio>("/servicios", { method: "POST", body: JSON.stringify(datos) });
}

export async function actualizarServicio(id: number, datos: DatosServicio): Promise<Servicio> {
  if (USAR_MOCK) {
    await pausa();
    validarDuplicado(datos.nombre_servicio, id);
    const actualizado = { ...datos, id_servicio: id };
    almacen = almacen.map((s) => (s.id_servicio === id ? actualizado : s));
    return actualizado;
  }
  return api<Servicio>(`/servicios/${id}`, { method: "PUT", body: JSON.stringify(datos) });
}
