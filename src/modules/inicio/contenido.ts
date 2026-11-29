/** Contenido editorial de la landing. Nombres, precios y duración vienen del catálogo existente. */
export interface PresentacionServicio {
  idServicio: number;
  etiqueta: string;
  descripcion: string;
  imagenUrl?: string | null;
}

// Pendiente solo la foto del salón. Las fotos de servicios vienen en imagen_url de GET /api/servicios.
export const imagenSalon: string | null = null;

export const serviciosDestacados: PresentacionServicio[] = [
  { idServicio: 1, etiqueta: "Clásico", descripcion: "Un corte para renovar tu estilo y acompañarte en tu día a día." },
  { idServicio: 2, etiqueta: "Color", descripcion: "Dale un nuevo matiz a tu cabello y encuentra el tono que va contigo." },
  { idServicio: 6, etiqueta: "Eventos", descripcion: "Un peinado especial para acompañarte en los momentos que quieres recordar." },
  { idServicio: 4, etiqueta: "Cuidado", descripcion: "Dedica un momento al cuidado de tus manos y a los pequeños detalles." },
];
