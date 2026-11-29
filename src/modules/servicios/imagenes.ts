export const TIPOS_IMAGEN_SERVICIO = ["image/jpeg", "image/png", "image/webp"];
export const MAX_BYTES_IMAGEN_SERVICIO = 5 * 1024 * 1024;

/** Validación rápida para la interfaz; el backend comprueba también el contenido real. */
export function validarImagenServicio(archivo: Pick<File, "type" | "size">): string | null {
  if (!TIPOS_IMAGEN_SERVICIO.includes(archivo.type)) return "Selecciona una imagen JPEG, PNG o WebP.";
  if (archivo.size === 0) return "El archivo está vacío. Selecciona otra imagen.";
  if (archivo.size > MAX_BYTES_IMAGEN_SERVICIO) return "La imagen no puede superar 5 MiB.";
  return null;
}
