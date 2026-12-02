import type { Rol } from "@/modules/usuarios/types";
import type { RespuestaLogin } from "./api";

export const EVENTO_SESION = "jokagi:sesion";

const DESTINOS: Record<Rol, string> = {
  cliente: "/cliente/servicios",
  estilista: "/estilista/agenda",
  administrador: "/admin/citas",
};

/** Lectura local solo para navegación; la firma y los permisos los valida el backend. */
export function vigenciaDelToken(token: string | null, ahora = Date.now()): { rol: Rol; exp: number } | null {
  if (!token) return null;
  try {
    const partes = token.split(".");
    if (partes.length !== 3 || partes.some((parte) => !parte || !/^[A-Za-z0-9_-]+$/.test(parte))) return null;
    const base64 = partes[1].replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (caracter) => caracter.charCodeAt(0));
    const datos = JSON.parse(new TextDecoder().decode(bytes));
    if (!datos || typeof datos !== "object" || typeof datos.exp !== "number" || !Number.isFinite(datos.exp) || datos.exp * 1000 <= ahora) return null;
    if (datos.iss !== "jokagi-backend" || datos.aud !== "jokagi-frontend" || typeof datos.sub !== "string" || !datos.sub) return null;
    if (typeof datos.rol !== "string" || !Object.prototype.hasOwnProperty.call(DESTINOS, datos.rol)) return null;
    return { rol: datos.rol as Rol, exp: datos.exp };
  } catch {
    return null;
  }
}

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

/** Cierra la sesión local sin borrar otras preferencias guardadas en el navegador. */
export function cerrarSesion(): void {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  } catch {
    throw new Error("No se pudo cerrar la sesión. Permite el almacenamiento del sitio e inténtalo de nuevo.");
  }
  window.dispatchEvent(new Event(EVENTO_SESION));
}
