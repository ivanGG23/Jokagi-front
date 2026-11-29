// Flechas para cambiar de día y botón "Hoy".
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fechaATexto, fechaDesdeTexto, formatearFechaLarga } from "@/shared/utils/formato";

interface Props {
  fecha: string; // "2026-12-03"
  hoy: string;
  onCambiar: (fecha: string) => void;
}

/** "2026-12-03" + 1 -> "2026-12-04" */
function moverDias(fecha: string, dias: number): string {
  const f = fechaDesdeTexto(fecha);
  f.setDate(f.getDate() + dias);
  return fechaATexto(f);
}

export function SelectorDia({ fecha, hoy, onCambiar }: Props) {
  const claseFlecha =
    "flex size-10 items-center justify-center rounded-full bg-superficie text-marino shadow-[0_1px_6px_rgba(15,42,71,0.08)] transition hover:bg-crema-clara";

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onCambiar(moverDias(fecha, -1))} aria-label="Día anterior" className={claseFlecha}>
          <ChevronLeft className="size-5" />
        </button>
        <h2 className="min-w-0 text-lg font-bold text-marino sm:text-xl">
          {formatearFechaLarga(fecha)}
          {fecha === hoy && <span className="ml-2 rounded-full bg-celeste px-2 py-0.5 align-middle text-xs font-semibold text-primario">Hoy</span>}
        </h2>
        <button type="button" onClick={() => onCambiar(moverDias(fecha, 1))} aria-label="Día siguiente" className={claseFlecha}>
          <ChevronRight className="size-5" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => onCambiar(hoy)}
        disabled={fecha === hoy}
        className="rounded-full bg-crema px-4 py-2 text-sm font-semibold text-marino transition hover:bg-piedra disabled:opacity-50"
      >
        Ir a hoy
      </button>
    </div>
  );
}
