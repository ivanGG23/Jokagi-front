import { api } from "@/shared/api/cliente";
import type { DatosLogin, DatosRegistro } from "./reglas";
import type { Usuario } from "@/modules/usuarios/types";

export interface RespuestaLogin {
  token: string;
  usuario: Usuario;
}

export async function iniciarSesion(datos: DatosLogin): Promise<RespuestaLogin> {
  return api<RespuestaLogin>("/auth/login", {
    method: "POST",
    cache: "no-store",
    body: JSON.stringify({ correo: datos.correo.trim().toLowerCase(), password: datos.password }),
  });
}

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
