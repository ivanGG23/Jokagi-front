// Lista de bloques agrupados por día. Los libres tienen una ✕ para borrarlos.
import { X } from "lucide-react";
import type { BloqueDisponibilidad } from "../types";
import { agruparPorFecha } from "../reglas";
import { formatearFechaLarga, formatearHora } from "@/shared/utils/formato";

interface Props {
  bloques: BloqueDisponibilidad[];
  onBorrar: (bloque: BloqueDisponibilidad) => void;
}

export function ListaBloques({ bloques, onBorrar }: Props) {
  const dias = agruparPorFecha(bloques);

  if (dias.length === 0) {
    return (
      <p className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">
        Todavía no tienes horarios. Crea tus primeros bloques para que los clientes puedan agendar contigo.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {dias.map(({ fecha, bloques: delDia }) => (
        <section key={fecha} className="rounded-2xl bg-superficie p-5 shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
          <h3 className="mb-3 font-semibold text-marino">{formatearFechaLarga(fecha)}</h3>
          <ul className="flex flex-wrap gap-2">
            {delDia.map((b) => {
              const libre = b.estado === "disponible";
              const horario = `${formatearHora(b.hora_inicio)} – ${formatearHora(b.hora_fin)}`;
              return (
                <li
                  key={b.id_disponibilidad}
                  className={`flex items-center gap-2 rounded-full py-2 text-sm ${
                    libre ? "bg-seleccion pr-2 pl-4 text-marino ring-1 ring-primario/30" : "bg-piedra px-4 text-gris"
                  }`}
                >
                  <span className="font-semibold">{horario}</span>
                  <span className={`text-xs font-semibold ${libre ? "text-primario" : "text-gris"}`}>
                    {libre ? "Libre" : "Reservado"}
                  </span>
                  {/* Solo los libres se pueden borrar: un reservado ya tiene una cita encima */}
                  {libre && (
                    <button
                      type="button"
                      onClick={() => onBorrar(b)}
                      aria-label={`Borrar el bloque de ${horario} del ${formatearFechaLarga(fecha)}`}
                      title="Borrar bloque"
                      className="flex size-6 items-center justify-center rounded-full text-gris transition hover:bg-peligro-suave hover:text-peligro-texto"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
