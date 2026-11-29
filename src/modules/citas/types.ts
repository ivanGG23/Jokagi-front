// Tipos del módulo de citas. Tienen la misma forma que las tablas de la BD,
// para que al conectar el backend solo se cambien los datos de prueba por la API.
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import type { Servicio } from "@/modules/servicios/types";

/** Tabla estilista + nombre del usuario */
export interface Estilista {
  id_estilista: number;
  nombre: string;
  especialidad: string;
  /** Ruta dentro de /public, por ejemplo "/estilistas/camila.jpg" (opcional) */
  foto?: string;
}

/** Estados posibles de una cita (igual que el CHECK de la tabla cita) */
export type EstadoCita = "pendiente" | "confirmada" | "cancelada" | "completada";

/** Una cita con sus datos relacionados: cita + disponibilidad + estilista + servicios */
export interface CitaDetalle {
  id_cita: number;
  estado: EstadoCita;
  fecha_creacion: string; // "AAAA-MM-DD"
  bloque: BloqueDisponibilidad;
  estilista: Estilista;
  servicios: Servicio[];
}

/** Lo que el cliente va eligiendo en el asistente de 3 pasos */
export interface SeleccionCita {
  servicios: number[]; // id_servicio[]
  idEstilista: number | null;
  fecha: string | null; // "AAAA-MM-DD"
  idDisponibilidad: number | null;
}

export type PasoAgendar = 1 | 2 | 3;

/** Datos del cliente que ve la estilista en su agenda (tabla usuario) */
export interface ClienteCita {
  id_usuario: number;
  nombre: string;
  telefono: string;
}

/** Cita vista desde la agenda de la estilista: igual que CitaDetalle, más quién es el cliente */
export interface CitaAgenda extends CitaDetalle {
  cliente: ClienteCita;
}
