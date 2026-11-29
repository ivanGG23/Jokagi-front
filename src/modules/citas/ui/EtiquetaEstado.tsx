import { BadgeCheck, CircleCheck, CircleX, Clock } from "lucide-react";
import type { EstadoCita } from "../types";

const estados: Record<EstadoCita, { texto: string; corto: string; clase: string; icono: typeof Clock }> = {
  pendiente: { texto: "Pendiente de confirmación", corto: "Pendiente", clase: "bg-amber-100 text-amber-900", icono: Clock },
  confirmada: { texto: "Confirmada y Reservada", corto: "Confirmada", clase: "bg-celeste text-noche", icono: BadgeCheck },
  completada: { texto: "Completada", corto: "Completada", clase: "bg-piedra text-marino", icono: CircleCheck },
  cancelada: { texto: "Cancelada", corto: "Cancelada", clase: "bg-peligro-suave text-peligro-texto", icono: CircleX },
};

interface Props {
  estado: EstadoCita;
  /** "destacada": con ícono (tarjeta grande) · "compacta": en mayúsculas con punto (listas) */
  variante?: "destacada" | "compacta";
}

/** Etiqueta de color con el estado de una cita. La pueden reutilizar las vistas del estilista y del admin. */
export function EtiquetaEstado({ estado, variante = "compacta" }: Props) {
  const { texto, corto, clase, icono: Icono } = estados[estado];

  if (variante === "destacada") {
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold ${clase}`}>
        <Icono className="size-4" />
        {texto}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${clase}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {corto}
    </span>
  );
}
