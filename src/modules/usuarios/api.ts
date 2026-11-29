import { api, ErrorApi } from "@/shared/api/cliente";
import { USUARIOS_MOCK } from "./mock";
import type { DatosUsuario, Usuario } from "./types";

// Mientras no exista el backend se trabaja con datos de prueba (mock.ts).
// Cuando esté listo: NEXT_PUBLIC_USAR_MOCK=false en .env.local y se borra el bloque mock.
const USAR_MOCK = process.env.NEXT_PUBLIC_USAR_MOCK !== "false";

// ---------- bloque mock (temporal) ----------
let almacen: Usuario[] = [...USUARIOS_MOCK];
const pausa = (ms = 300) => new Promise((resolver) => setTimeout(resolver, ms));

function validarCorreo(correo: string, idActual?: number) {
  const repetido = almacen.some(
    (u) => u.id_usuario !== idActual && u.correo.toLowerCase() === correo.trim().toLowerCase(),
  );
  if (repetido) throw new ErrorApi("Ya existe un usuario con ese correo", 409);
}

function aUsuario(id: number, d: DatosUsuario): Usuario {
  return {
    id_usuario: id,
    nombre: d.nombre,
    correo: d.correo,
    telefono: d.telefono,
    rol: d.rol,
    especialidad: d.rol === "estilista" ? d.especialidad : null,
  };
}
// --------------------------------------------

export async function listarUsuarios(): Promise<Usuario[]> {
  if (USAR_MOCK) {
    await pausa();
    return [...almacen];
  }
  return api<Usuario[]>("/usuarios");
}

/** El administrador crea cuentas (sobre todo estilistas); los clientes se registran solos en /registro. */
export async function crearUsuario(datos: DatosUsuario): Promise<Usuario> {
  if (USAR_MOCK) {
    await pausa();
    validarCorreo(datos.correo);
    const nuevo = aUsuario(Math.max(0, ...almacen.map((u) => u.id_usuario)) + 1, datos);
    almacen = [...almacen, nuevo];
    return nuevo;
  }
  return api<Usuario>("/usuarios", { method: "POST", body: JSON.stringify(datos) });
}

/** Al editar no se envía contraseña ni se cambia el rol. */
export async function actualizarUsuario(id: number, datos: DatosUsuario): Promise<Usuario> {
  if (USAR_MOCK) {
    await pausa();
    validarCorreo(datos.correo, id);
    const actualizado = aUsuario(id, datos);
    almacen = almacen.map((u) => (u.id_usuario === id ? actualizado : u));
    return actualizado;
  }
  return api<Usuario>(`/usuarios/${id}`, { method: "PUT", body: JSON.stringify(datos) });
}