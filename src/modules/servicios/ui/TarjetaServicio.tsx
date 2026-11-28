// Tarjeta de un servicio del catálogo, con su botón "Elegir".
import { Check, Plus, Sparkles, Timer } from "lucide-react";
import type { Servicio } from "../types";
import { formatearHorasMinutos, formatearPrecio } from "@/shared/utils/formato";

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
      <span className="flex size-10 items-center justify-center rounded-full bg-celeste text-primario">
        <Sparkles className="size-5" />
      </span>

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
