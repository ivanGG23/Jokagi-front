// Tarjeta de un servicio del catálogo, con su botón "Elegir".
import { Check, Plus, Sparkles, Timer } from "lucide-react";
import type { Servicio } from "../types";
import { formatearHorasMinutos, formatearPrecio } from "@/shared/utils/formato";
import { ImagenOpcional } from "@/shared/ui/ImagenOpcional";

interface Props {
  servicio: Servicio;
  elegido: boolean;
  onAlternar: () => void;
}

export function TarjetaServicio({ servicio, elegido, onAlternar }: Props) {
  return (
    <article
      className={`flex flex-col rounded-2xl p-5 transition ${
        elegido
          ? "bg-seleccion shadow-[0_6px_16px_-6px_rgba(15,42,71,0.25)] ring-2 ring-primario"
          : "bg-superficie shadow-[0_1px_8px_rgba(15,42,71,0.06)]"
      }`}
    >
      <ImagenOpcional src={servicio.imagen_url} alt={servicio.nombre_servicio} className="aspect-[5/3] rounded-xl bg-crema-clara"
        respaldo={<div className="flex h-full items-center justify-center text-primario"><Sparkles size={30} aria-hidden /></div>} />

      <h2 className="mt-4 text-[17px] font-semibold text-marino">{servicio.nombre_servicio}</h2>

      <p className="mt-2 flex items-center gap-1 text-sm text-gris">
        <Timer className="size-3.5" />
        {formatearHorasMinutos(servicio.duracion_minutos)}
      </p>

      {/* mt-auto empuja el precio y el botón al fondo: todas las tarjetas quedan alineadas */}
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="text-lg font-bold text-marino">{formatearPrecio(servicio.precio)}</span>
        <button
          type="button"
          aria-pressed={elegido}
          onClick={onAlternar}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
            elegido ? "bg-primario text-white" : "bg-crema text-marino hover:bg-celeste"
          }`}
        >
          {elegido ? <Check className="size-4" strokeWidth={3} /> : <Plus className="size-4" />}
          {elegido ? "Elegido" : "Elegir"}
        </button>
      </div>
    </article>
  );
}
