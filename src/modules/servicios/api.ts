import { api, ErrorApi } from "@/shared/api/cliente";
import { SERVICIOS_MOCK, serviciosDePrueba } from "./mock";
import type { DatosServicio, OpcionesImagenServicio, Servicio } from "./types";
import { validarImagenServicio } from "./imagenes";

// false conecta servicios e imágenes al backend; true conserva el catálogo de prueba.
// Los archivos de mocks se mantienen para el trabajo aislado del frontend.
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
  return api<Servicio[]>("/servicios", { cache: "no-store" });
}

/** El administrador ve todos los servicios, también los inactivos. */
export async function listarServicios(): Promise<Servicio[]> {
  if (USAR_MOCK) {
    await pausa();
    return [...almacen];
  }
  return api<Servicio[]>("/servicios?incluirInactivos=true", { cache: "no-store" });
}

function cuerpoServicio(datos: DatosServicio, opciones: OpcionesImagenServicio, creando = false): BodyInit {
  if (opciones.imagen && opciones.eliminarImagen) throw new ErrorApi("No puedes subir y eliminar una imagen a la vez", 400);
  if (creando && opciones.eliminarImagen) throw new ErrorApi("Solo se puede eliminar una imagen al editar un servicio", 400);
  const campos = {
    nombre_servicio: datos.nombre_servicio,
    duracion_minutos: datos.duracion_minutos,
    precio: datos.precio,
    activo: datos.activo,
  };
  if (opciones.imagen) {
    const error = validarImagenServicio(opciones.imagen);
    if (error) throw new ErrorApi(error, 400, { imagen: error });
    if (USAR_MOCK) throw new ErrorApi("La carga de imágenes requiere conectar la API real de servicios.", 400);
    const formulario = new FormData();
    for (const [campo, valor] of Object.entries(campos)) formulario.append(campo, String(valor));
    formulario.append("imagen", opciones.imagen);
    return formulario;
  }
  return JSON.stringify({ ...campos, ...(opciones.eliminarImagen ? { eliminar_imagen: true } : {}) });
}

export async function crearServicio(datos: DatosServicio, opciones: OpcionesImagenServicio = {}): Promise<Servicio> {
  const body = cuerpoServicio(datos, opciones, true);
  if (USAR_MOCK) {
    await pausa();
    validarDuplicado(datos.nombre_servicio);
    const id = Math.max(0, ...almacen.map((s) => s.id_servicio)) + 1;
    const nuevo = { ...datos, id_servicio: id };
    almacen = [...almacen, nuevo];
    return nuevo;
  }
  return api<Servicio>("/servicios", { method: "POST", body });
}

export async function actualizarServicio(id: number, datos: DatosServicio, opciones: OpcionesImagenServicio = {}): Promise<Servicio> {
  const body = cuerpoServicio(datos, opciones);
  if (USAR_MOCK) {
    await pausa();
    validarDuplicado(datos.nombre_servicio, id);
    const anterior = almacen.find((s) => s.id_servicio === id);
    const actualizado = { ...anterior, ...datos, id_servicio: id, ...(opciones.eliminarImagen ? { imagen_url: null } : {}) };
    almacen = almacen.map((s) => (s.id_servicio === id ? actualizado : s));
    return actualizado;
  }
  return api<Servicio>(`/servicios/${id}`, { method: "PUT", body });
}
