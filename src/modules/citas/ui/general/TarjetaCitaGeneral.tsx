import { Scissors } from "lucide-react";
import { formatearHora, formatearPrecio } from "@/shared/utils/formato";
import { totalesDeServicios } from "../../reglas";
import type { CitaAgenda, EstadoCita } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

const fondos: Record<EstadoCita, string> = {
  pendiente: "bg-superficie",
  confirmada: "bg-superficie",
  completada: "bg-crema",
  cancelada: "bg-peligro-suave/40",
};

export function TarjetaCitaGeneral({ cita }: { cita: CitaAgenda }) {
  const servicios = cita.servicios.map((s) => s.nombre_servicio).join(" + ");
  const { precio } = totalesDeServicios(cita.servicios);

  return (
    <article className={`flex h-full flex-col gap-1 overflow-hidden rounded-xl border border-borde p-2.5 shadow-sm ${fondos[cita.estado]}`}>
      <div className="flex flex-wrap items-center justify-between gap-1">
        <EtiquetaEstado estado={cita.estado} />
        <span className="whitespace-nowrap font-mono text-[10px] font-semibold">
          {formatearHora(cita.bloque.hora_inicio)}-{formatearHora(cita.bloque.hora_fin)}
        </span>
      </div>
      <h3 className="truncate text-sm font-bold" title={cita.cliente.nombre}>{cita.cliente.nombre}</h3>
      <p className="flex items-center gap-1 text-xs text-gris" title={servicios}>
        <Scissors size={12} className="shrink-0" />
        <span className="truncate">{servicios}</span>
      </p>
      <p className={`mt-auto text-sm font-extrabold ${cita.estado === "cancelada" ? "line-through" : ""}`}>
        {formatearPrecio(precio)}
      </p>
    </article>
  );
}

interface Props {
  cita: CitaAgenda;
  /** Si se pasa, las citas pendientes y confirmadas muestran el botón Cancelar. */
  onCancelar?: (cita: CitaAgenda) => void;
}

export function TarjetaCitaGeneral({ cita, onCancelar }: Props) {


      <div className="mt-auto flex items-end justify-between gap-2">
        <p className={`text-sm font-extrabold ${cita.estado === "cancelada" ? "line-through" : ""}`}>
          {formatearPrecio(precio)}
        </p>
        {onCancelar && (cita.estado === "pendiente" || cita.estado === "confirmada") && (
          <button
            type="button"
            onClick={() => onCancelar(cita)}
            aria-label={`Cancelar la cita de ${cita.cliente.nombre}`}
            className="text-xs font-semibold text-peligro hover:underline"
          >
            Cancelar
          </button>
        )}
      </div>