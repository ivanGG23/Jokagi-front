import Link from "next/link";
import { Clock3, Plus, Scissors } from "lucide-react";
import type { Servicio } from "../types";
import { ImagenOpcional } from "@/shared/ui/ImagenOpcional";
import { formatearDuracion, formatearPrecio } from "@/shared/utils/formato";

interface Props {
  servicio: Servicio;
  etiqueta: string;
  descripcion: string;
  imagenUrl?: string | null;
}

export function TarjetaServicioDestacado({ servicio, etiqueta, descripcion, imagenUrl }: Props) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-superficie p-5 shadow-[0_1px_2px_rgba(15,42,71,0.04)]">
      <div className="relative">
        <ImagenOpcional src={servicio.imagen_url ?? imagenUrl} alt={servicio.nombre_servicio} className="aspect-[5/4] rounded-xl bg-crema-clara"
          respaldo={<div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-crema-clara to-crema">
            <span className="flex size-16 items-center justify-center rounded-full border border-superficie bg-superficie/60 text-primario/70"><Scissors size={28} strokeWidth={1.3} aria-hidden /></span>
          </div>} />
        <span className="absolute top-3 right-3 rounded-full bg-superficie/95 px-3 py-1 text-[10px] font-semibold tracking-wide">{etiqueta}</span>
      </div>
      <h3 className="mt-4 text-sm leading-5 font-semibold">{servicio.nombre_servicio}</h3>
      <p className="mt-1 flex items-center gap-1 text-xs text-gris"><Clock3 size={13} aria-hidden />{formatearDuracion(servicio.duracion_minutos)}</p>
      <p className="mt-2 mb-6 text-sm leading-6 text-gris">{descripcion}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <span className="text-[9px] font-medium tracking-widest text-gris">INVERSIÓN</span>
        <span className="text-base font-bold">{formatearPrecio(servicio.precio)}</span>
      </div>
      <Link href={`/cliente/agendar?servicios=${servicio.id_servicio}`} aria-label={`Seleccionar y agendar: ${servicio.nombre_servicio}`}
        className="mt-3 inline-flex items-center justify-center gap-1 rounded-full bg-crema px-2 py-2 text-xs font-semibold transition hover:bg-celeste focus-visible:outline-2 focus-visible:outline-primario">
        Seleccionar y agendar <Plus size={14} aria-hidden />
      </Link>
    </article>
  );
}
