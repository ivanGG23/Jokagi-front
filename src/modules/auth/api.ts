import { api } from "@/shared/api/cliente";
import type { DatosRegistro } from "./reglas";

export interface RespuestaRegistro {
  mensaje: string;
  usuario: {
    id_usuario: number;
    nombre: string;
    correo: string;
    telefono: string;
    rol: "cliente";
  };
}

export async function registrarCliente(datos: DatosRegistro): Promise<RespuestaRegistro> {
  return api<RespuestaRegistro>("/auth/registro", {
    method: "POST",
    body: JSON.stringify({
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim().toLowerCase(),
      telefono: datos.telefono,
      password: datos.password,
      confirmar: datos.confirmar,
    }),
  });
}
