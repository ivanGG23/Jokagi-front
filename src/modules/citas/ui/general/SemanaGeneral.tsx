import { formatearDiaMes, formatearFechaCorta, formatearHora } from "@/shared/utils/formato";
import { citasDelDia } from "../../reglas";
import type { CitaAgenda } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

interface Props {
  dias: string[]; // de lunes a domingo, "AAAA-MM-DD"
  citas: CitaAgenda[]; // ya filtradas por estilista y estado
  onElegirDia: (fecha: string) => void;
  onCancelar?: (cita: CitaAgenda) => void;
}

export function SemanaGeneral({ dias, citas, onElegirDia, onCancelar }: Props) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-superficie shadow-sm">
      <div className="grid min-w-max grid-cols-[repeat(7,minmax(10rem,1fr))]">
        {dias.map((dia) => {
          const delDia = citasDelDia(citas, dia);
          return (
            <section key={dia} className="border-l border-borde first:border-l-0">
              {/* El encabezado abre ese día en la vista "Día" */}
              <button
                type="button"
                onClick={() => onElegirDia(dia)}
                className="w-full border-b border-borde bg-crema p-2.5 text-left hover:bg-piedra"
              >
                <p className="text-sm font-bold">{formatearFechaCorta(dia).split(" ")[0]}</p>
                <p className="text-[11px] text-gris">
                  {formatearDiaMes(dia)} · {delDia.length} {delDia.length === 1 ? "cita" : "citas"}
                </p>
              </button>

              <ul className="min-h-64 space-y-2 p-2">
                {delDia.length === 0 && <li className="pt-4 text-center text-xs text-gris">Sin citas</li>}
                {delDia.map((c) => (
                  <li key={c.id_cita} className="rounded-xl border border-borde p-2 text-xs shadow-sm">
                    <p className="font-mono text-[10px] font-semibold">
                      {formatearHora(c.bloque.hora_inicio)}-{formatearHora(c.bloque.hora_fin)}
                    </p>
                    <p className="truncate text-sm font-bold" title={c.cliente.nombre}>{c.cliente.nombre}</p>
                    <p className="mb-1.5 truncate text-gris">{c.estilista.nombre}</p>
                    <div className="flex items-center justify-between gap-2">
                      <EtiquetaEstado estado={c.estado} />
                      {onCancelar && (c.estado === "pendiente" || c.estado === "confirmada") && (
                        <button
                          type="button"
                          onClick={() => onCancelar(c)}
                          aria-label={`Cancelar la cita de ${c.cliente.nombre}`}
                          className="font-semibold text-peligro hover:underline"
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}