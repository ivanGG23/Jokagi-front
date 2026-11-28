export type Rol = "cliente" | "estilista" | "administrador";

export interface Usuario {
  id_usuario: number;
  nombre: string;
  correo: string;
  telefono: string;
  rol: Rol;
  especialidad: string | null; // solo los estilistas la tienen
}
