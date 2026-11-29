export interface Servicio {
  id_servicio: number;
  nombre_servicio: string;
  duracion_minutos: number;
  precio: number;
  activo: boolean;
}

/** Lo que se manda al backend para crear o editar un servicio. */
export type DatosServicio = Omit<Servicio, "id_servicio">;