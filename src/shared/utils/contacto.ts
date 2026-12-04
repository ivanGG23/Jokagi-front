// Datos de contacto de JOKAGI usados en varias pantallas.
export const DIRECCION_JOKAGI = "Calle Central Norte, Suchiapa, Chiapas";

/**
 * Número de WhatsApp del estudio en formato internacional, sin "+" ni espacios
 * (52 = México). PENDIENTE: reemplazar por el número real.
 */
export const WHATSAPP_JOKAGI = "520000000000";

/** Link para abrir un chat de WhatsApp con un mensaje ya escrito */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_JOKAGI}?text=${encodeURIComponent(mensaje)}`;
}
