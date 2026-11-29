import type { Rol } from "@/modules/usuarios/types";
import type { RespuestaLogin } from "./api";

export const EVENTO_SESION = "jokagi:sesion";

const DESTINOS: Record<Rol, string> = {
  cliente: "/cliente/mis-citas",
  estilista: "/estilista/agenda",
  administrador: "/admin/citas",
};

/** Destinos fijos: nunca se navega a una URL recibida de la API. */
export function destinoPorRol(rol: Rol): string {
  if (!Object.prototype.hasOwnProperty.call(DESTINOS, rol)) {
    throw new Error("El servidor devolvió un rol no reconocido.");
  }
  return DESTINOS[rol];
}

/** Conserva exclusivamente el token y el usuario público; nunca las credenciales del formulario. */
export function guardarSesion(sesion: RespuestaLogin): void {
  if (!sesion || typeof sesion.token !== "string" || !sesion.token.trim() || !sesion.usuario) {
    throw new Error("El servidor no devolvió una sesión válida.");
  }
  destinoPorRol(sesion.usuario.rol);
  const { id_usuario, nombre, correo, telefono, rol, especialidad } = sesion.usuario;
  try {
    localStorage.setItem("usuario", JSON.stringify({ id_usuario, nombre, correo, telefono, rol, especialidad }));
    localStorage.setItem("token", sesion.token);
  } catch {
    // Evita dejar una sesión parcialmente guardada si el navegador bloquea el almacenamiento.
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
    } catch { /* El almacenamiento puede estar completamente bloqueado. */ }
    throw new Error("No se pudo guardar la sesión. Permite el almacenamiento del sitio e inténtalo de nuevo.");
  }
  window.dispatchEvent(new Event(EVENTO_SESION));
}
