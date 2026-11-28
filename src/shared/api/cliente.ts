const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

/** Error que devuelve el backend (código HTTP, mensaje y errores por campo). */
export class ErrorApi extends Error {
  status: number;
  errores?: Record<string, string>;

  constructor(mensaje: string, status: number, errores?: Record<string, string>) {
    super(mensaje);
    this.status = status;
    this.errores = errores;
  }
}

export function obtenerToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

/** fetch base: agrega la URL del backend y el token, y convierte los errores en ErrorApi. */
export async function api<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  const token = obtenerToken();
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opciones.headers,
    },
  });

  const cuerpo = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new ErrorApi(cuerpo?.error ?? "No se pudo conectar con el servidor", respuesta.status, cuerpo?.errores);
  }
  return cuerpo as T;
}
