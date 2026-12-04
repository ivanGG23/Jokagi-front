// Aviso de citas por confirmar que están en otros días distintos al que se está viendo.
// Cada renglón lleva a ese día con un clic, para no recorrer la agenda con las flechas.
import { BellRing } from "lucide-react";
import { formatearFechaCorta, formatearHora } from "@/shared/utils/formato";
import type { CitaAgenda } from "../../types";

interface Props {
  citas: CitaAgenda[]; // pendientes de otros días, ordenadas por fecha y hora
  hoy: string; // "2026-12-04"
  onVer: (fecha: string) => void;
}

const MAXIMO_VISIBLES = 5;

export function AvisoPendientes({ citas, hoy, onVer }: Props) {
  if (citas.length === 0) return null;

  const visibles = citas.slice(0, MAXIMO_VISIBLES);
  const restantes = citas.length - visibles.length;

  return (
    <section
      aria-label="Citas por confirmar en otros días"
      className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5"
    >
      <h2 className="flex items-center gap-2 text-sm font-bold text-amber-900">
        <BellRing className="size-4 shrink-0" />
        {citas.length === 1
          ? "Tienes 1 cita por confirmar en otro día"
          : `Tienes ${citas.length} citas por confirmar en otros días`}
      </h2>

      <ul className="mt-3 space-y-2">
        {visibles.map((c) => (
          <li
            key={c.id_cita}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-superficie px-4 py-3 text-sm"
          >
            <p className="min-w-0 text-marino">
              <span className="font-semibold">{formatearFechaCorta(c.bloque.fecha)}</span>
              {" · "}
              {formatearHora(c.bloque.hora_inicio)}
              {" · "}
              {c.cliente.nombre}
              {c.bloque.fecha < hoy && (
                <span className="ml-2 rounded bg-peligro-suave px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-peligro-texto">
                  Ya pasó
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => onVer(c.bloque.fecha)}
              className="rounded-full bg-crema px-3 py-1.5 text-xs font-semibold text-marino transition hover:bg-piedra"
            >
              Ver día →
            </button>
          </li>
        ))}
      </ul>

      {restantes > 0 && (
        <p className="mt-3 text-xs text-amber-900">
          y {restantes === 1 ? "1 cita más" : `${restantes} citas más`}: al confirmar estas aparecerán las siguientes.
        </p>
      )}
    </section>
  );
}