import { CircleX, Info, TriangleAlert } from "lucide-react";
import { formatearDiaMes } from "@/shared/utils/formato";
import type { CitaDetalle } from "../../types";

interface Props {
  cita: CitaDetalle;
  onMantener: () => void;
  onConfirmar: () => void;
}

/** Recuadro "¿Deseas cancelar tu cita…?" que aparece dentro de la tarjeta */
export function ConfirmarCancelacion({ cita, onMantener, onConfirmar }: Props) {
  return (
    <div role="region" aria-labelledby="titulo-cancelacion" className="mt-7 rounded-xl border border-borde bg-crema p-5 sm:p-6">
      <div className="flex gap-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-peligro-suave text-peligro">
          <TriangleAlert className="size-5" />
        </span>
        <div className="min-w-0">
          <p id="titulo-cancelacion" className="text-[17px] font-semibold text-marino">
            ¿Deseas cancelar tu cita del {formatearDiaMes(cita.bloque.fecha)} con {cita.estilista.nombre}?
          </p>
          <p className="mt-1 text-[15px] text-gris">Se liberará el espacio para otros clientes.</p>
          <p className="mt-2 flex items-start gap-1.5 rounded bg-superficie px-2 py-1 text-[13px] text-marino">
            <Info className="mt-0.5 size-3.5 shrink-0 text-primario" />
            <span>
              <strong className="font-semibold">Política JOKAGI:</strong> Cancelación sin cargo con más de 24h de
              anticipación.
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onMantener}
          className="inline-flex h-10 items-center rounded-full bg-superficie px-6 text-[15px] font-semibold text-marino shadow-[0_1px_6px_rgba(15,42,71,0.08)] transition hover:bg-crema-clara"
        >
          Mantener cita
        </button>
        <button
          type="button"
          onClick={onConfirmar}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-peligro px-6 text-[15px] font-semibold text-white transition hover:bg-peligro-texto"
        >
          <CircleX className="size-4" />
          Sí, cancelar cita
        </button>
      </div>
    </div>
  );
}
