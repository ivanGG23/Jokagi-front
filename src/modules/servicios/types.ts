export interface Servicio {
  id_servicio: number;
  nombre_servicio: string;
  duracion_minutos: number;
  precio: number;
  activo: boolean;
  imagen_url?: string | null;
}

/** Lo que se manda al backend para crear o editar un servicio. */
export type DatosServicio = Omit<Servicio, "id_servicio" | "imagen_url">;

export interface OpcionesImagenServicio {
  imagen?: File | null;
  eliminarImagen?: boolean;
}
