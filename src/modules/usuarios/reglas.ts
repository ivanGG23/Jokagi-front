import type { Rol, Usuario } from "./types";

export const ROLES: { valor: Rol; texto: string; plural: string }[] = [
  { valor: "cliente", texto: "Cliente", plural: "Clientes" },
  { valor: "estilista", texto: "Estilista", plural: "Estilistas" },
  { valor: "administrador", texto: "Administrador", plural: "Administradores" },
];

export const POR_PAGINA = 8;

export type FiltroRol = Rol | "todos";

export type ErroresUsuario = Partial<
  Record<"nombre" | "correo" | "telefono" | "especialidad" | "password", string>
>;

interface CamposUsuario {
  nombre: string;
  correo: string;
  telefono: string;
  rol: Rol;
  especialidad: string;
  password: string;
  esNuevo: boolean;
}

export function soloDigitos(texto: string): string {
  return texto.replace(/\D/g, "");
}

export function validarUsuario(c: CamposUsuario): ErroresUsuario {
  const errores: ErroresUsuario = {};
  if (!c.nombre.trim()) errores.nombre = "El nombre es obligatorio";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.correo.trim())) errores.correo = "Escribe un correo válido";
  if (soloDigitos(c.telefono).length !== 10) errores.telefono = "Debe tener 10 dígitos";
  if (c.rol === "estilista" && !c.especialidad.trim()) errores.especialidad = "Indica la especialidad";
  if (c.esNuevo && c.password.length < 8) errores.password = "Mínimo 8 caracteres";
  return errores;
}

/** "5512345678" -> "55 1234 5678" */
export function formatearTelefono(telefono: string): string {
  const d = soloDigitos(telefono);
  return d.length === 10 ? `${d.slice(0, 2)} ${d.slice(2, 6)} ${d.slice(6)}` : telefono;
}

/** "Camila Morales" -> "CM" */
export function iniciales(nombre: string): string {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

/** 91 -> "JK-0091" */
export function codigoUsuario(id: number): string {
  return `JK-${String(id).padStart(4, "0")}`;
}

export function textoRol(rol: Rol): string {
  return ROLES.find((r) => r.valor === rol)?.texto ?? rol;
}

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Busca por nombre, correo o teléfono y, opcionalmente, por rol. */
export function filtrarUsuarios(usuarios: Usuario[], busqueda: string, rol: FiltroRol): Usuario[] {
  const buscado = normalizar(busqueda);
  const buscadoDigitos = soloDigitos(busqueda);
  return usuarios.filter((u) => {
    if (rol !== "todos" && u.rol !== rol) return false;
    if (!buscado) return true;
    return (
      normalizar(u.nombre).includes(buscado) ||
      normalizar(u.correo).includes(buscado) ||
      (buscadoDigitos !== "" && u.telefono.includes(buscadoDigitos))
    );
  });
}

export function contarPorRol(usuarios: Usuario[]): Record<FiltroRol, number> {
  return {
    todos: usuarios.length,
    cliente: usuarios.filter((u) => u.rol === "cliente").length,
    estilista: usuarios.filter((u) => u.rol === "estilista").length,
    administrador: usuarios.filter((u) => u.rol === "administrador").length,
  };
}

export function totalPaginas(total: number): number {
  return Math.max(1, Math.ceil(total / POR_PAGINA));
}

export function paginar<T>(lista: T[], pagina: number): T[] {
  return lista.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
}