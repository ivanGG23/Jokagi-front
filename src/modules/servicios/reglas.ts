import type { Rol, Usuario, Servicio } from "./types";

// ==========================================
// CONFIGURACIONES GENERALES
// ==========================================

export const LIMITES = {
  nombreMax: 100,
  duracionMin: 1,
  duracionMax: 600,
};

export const POR_PAGINA = 8;

// ==========================================
// FUNCIONES GENERALES
// ==========================================

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// ==========================================
// GESTIÓN DE SERVICIOS
// ==========================================

export type ErroresServicio = Partial<
  Record<"nombre" | "duracion" | "precio", string>
>;

interface CamposServicio {
  nombre: string;
  duracion: string;
  precio: string;
}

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

export function idsDesdeTexto(
  texto: string | undefined,
  servicios: Servicio[]
): number[] {
  if (!texto) return [];

  const existentes = new Set(servicios.map((s) => s.id_servicio));

  const ids = texto
    .split(",")
    .map(Number)
    .filter((id) => existentes.has(id));

  return [...new Set(ids)];
}

export function validarServicio({
  nombre,
  duracion,
  precio,
}: CamposServicio): ErroresServicio {
  const errores: ErroresServicio = {};

  if (!nombre.trim()) {
    errores.nombre = "El nombre es obligatorio";
  } else if (nombre.trim().length > LIMITES.nombreMax) {
    errores.nombre = `Máximo ${LIMITES.nombreMax} caracteres`;
  }

  if (!/^\d{1,3}$/.test(duracion.trim())) {
    errores.duracion = "Escribe la duración en minutos (número entero)";
  } else {
    const minutos = Number(duracion);

    if (
      minutos < LIMITES.duracionMin ||
      minutos > LIMITES.duracionMax
    ) {
      errores.duracion = `Debe estar entre ${LIMITES.duracionMin} y ${LIMITES.duracionMax} minutos`;
    }
  }

  if (!/^\d{1,6}([.,]\d{1,2})?$/.test(precio.trim())) {
    errores.precio = "Escribe un precio válido, por ejemplo 550 o 550.50";
  }

  return errores;
}

/** "550,50" -> 550.5 */
export function precioANumero(texto: string): number {
  return Number(texto.trim().replace(",", "."));
}

export function duracionPromedio(servicios: Servicio[]): number {
  if (servicios.length === 0) return 0;

  return Math.round(
    servicios.reduce((suma, s) => suma + s.duracion_minutos, 0) /
      servicios.length
  );
}

export function precioPromedio(servicios: Servicio[]): number {
  if (servicios.length === 0) return 0;

  return Math.round(
    servicios.reduce((suma, s) => suma + s.precio, 0) /
      servicios.length
  );
}

// ==========================================
// GESTIÓN DE USUARIOS
// ==========================================

export const ROLES: {
  valor: Rol;
  texto: string;
  plural: string;
}[] = [
  { valor: "cliente", texto: "Cliente", plural: "Clientes" },
  { valor: "estilista", texto: "Estilista", plural: "Estilistas" },
  {
    valor: "administrador",
    texto: "Administrador",
    plural: "Administradores",
  },
];

export type FiltroRol = Rol | "todos";

export type ErroresUsuario = Partial<
  Record<
    "nombre" | "correo" | "telefono" | "especialidad" | "password",
    string
  >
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

  if (!c.nombre.trim()) {
    errores.nombre = "El nombre es obligatorio";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.correo.trim())) {
    errores.correo = "Escribe un correo válido";
  }

  if (soloDigitos(c.telefono).length !== 10) {
    errores.telefono = "Debe tener 10 dígitos";
  }

  if (c.rol === "estilista" && !c.especialidad.trim()) {
    errores.especialidad = "Indica la especialidad";
  }

  if (c.esNuevo && c.password.length < 8) {
    errores.password = "Mínimo 8 caracteres";
  }

  return errores;
}

/** "5512345678" -> "55 1234 5678" */
export function formatearTelefono(telefono: string): string {
  const d = soloDigitos(telefono);

  return d.length === 10
    ? `${d.slice(0, 2)} ${d.slice(2, 6)} ${d.slice(6)}`
    : telefono;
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

/** Busca por nombre, correo o teléfono y, opcionalmente, por rol. */
export function filtrarUsuarios(
  usuarios: Usuario[],
  busqueda: string,
  rol: FiltroRol
): Usuario[] {
  const buscado = normalizar(busqueda);
  const buscadoDigitos = soloDigitos(busqueda);

  return usuarios.filter((u) => {
    if (rol !== "todos" && u.rol !== rol) return false;

    if (!buscado) return true;

    return (
      normalizar(u.nombre).includes(buscado) ||
      normalizar(u.correo).includes(buscado) ||
      (buscadoDigitos !== "" &&
        u.telefono.includes(buscadoDigitos))
    );
  });
}

export function contarPorRol(
  usuarios: Usuario[]
): Record<FiltroRol, number> {
  return {
    todos: usuarios.length,
    cliente: usuarios.filter((u) => u.rol === "cliente").length,
    estilista: usuarios.filter((u) => u.rol === "estilista").length,
    administrador: usuarios.filter(
      (u) => u.rol === "administrador"
    ).length,
  };
}

// ==========================================
// PAGINACIÓN
// ==========================================

export function totalPaginas(total: number): number {
  return Math.max(1, Math.ceil(total / POR_PAGINA));
}

export function paginar<T>(lista: T[], pagina: number): T[] {
  return lista.slice(
    (pagina - 1) * POR_PAGINA,
    pagina * POR_PAGINA
  );
}