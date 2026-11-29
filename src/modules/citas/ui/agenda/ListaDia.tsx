// Lista del día: cada bloque con su hora a la izquierda y, a la derecha,
// la cita o el aviso de "Libre". Las canceladas van al final.
import Link from "next/link";
import { CalendarX } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { formatearHora } from "@/shared/utils/formato";
import type { RenglonAgenda } from "../../reglas";
import type { CitaAgenda } from "../../types";
import { TarjetaCitaAgenda } from "./TarjetaCitaAgenda";

interface Props {
  renglones: RenglonAgenda<CitaAgenda>[];
  canceladas: CitaAgenda[];
  proximoDia: string | null; // siguiente día con horarios, para el botón del aviso
  onIrA: (fecha: string) => void;
  onAvanzar: (cita: CitaAgenda) => void;
}

export function ListaDia({ renglones, canceladas, proximoDia, onIrA, onAvanzar }: Props) {
  if (renglones.length === 0) {
    return (
      <div className="rounded-2xl bg-crema-clara p-8 text-center">
        <CalendarX className="mx-auto size-8 text-gris-claro" />
        <p className="mt-3 font-semibold text-marino">No tienes horarios este día</p>
        <p className="mt-1 text-sm text-gris">
          Puedes abrir horarios en{" "}
          <Link href="/estilista/disponibilidad" className="font-semibold text-primario hover:underline">
            Mi disponibilidad
          </Link>
          .
        </p>
        {proximoDia && (
          <button
            type="button"
            onClick={() => onIrA(proximoDia)}
            className="mt-4 rounded-full bg-superficie px-4 py-2 text-sm font-semibold text-marino shadow-[0_1px_6px_rgba(15,42,71,0.08)] hover:bg-crema"
          >
            Ir al próximo día con horarios →
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <ol className="space-y-3">
        {renglones.map((r) => (
          <li key={r.bloque.id_disponibilidad} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <Hora bloque={r.bloque} />
            {r.tipo === "cita" ? (
              <TarjetaCitaAgenda cita={r.cita} onAvanzar={onAvanzar} />
            ) : (
              <div className="flex flex-1 items-center rounded-2xl border-2 border-dashed border-borde px-5 py-4 text-sm text-gris">
                <span className="font-semibold text-primario">Libre</span>&nbsp;· nadie ha reservado este horario
              </div>
            )}
          </li>
        ))}
      </ol>

      {canceladas.length > 0 && (
        <section className="mt-8">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gris">Canceladas ({canceladas.length})</h3>
          <ol className="space-y-3">
            {canceladas.map((c) => (
              <li key={c.id_cita} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                <Hora bloque={c.bloque} />
                <TarjetaCitaAgenda cita={c} />
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

function Hora({ bloque }: { bloque: BloqueDisponibilidad }) {
  return (
    <p className="shrink-0 pt-1 text-sm font-semibold text-marino sm:w-32 sm:pt-5">
      {formatearHora(bloque.hora_inicio)} – {formatearHora(bloque.hora_fin)}
    </p>
  );
}
