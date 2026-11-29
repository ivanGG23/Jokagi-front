export type Rol = "cliente" | "estilista" | "administrador";

export interface Usuario {
  id_usuario: number;
  nombre: string;
  correo: string;
  telefono: string; // 10 dígitos, sin espacios
  rol: Rol;
  especialidad: string | null; // solo los estilistas la tienen
}

/** Lo que se manda al backend. La contraseña solo se envía al crear (el backend la guarda cifrada). */
export interface DatosUsuario {
  nombre: string;
  correo: string;
  telefono: string;
  rol: Rol;
  especialidad: string | null;
  password?: string;
}