import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { formatearFechaLarga, formatearHora } from "@/shared/utils/formato";
import { codigoCita } from "../../reglas";
import type { CitaDetalle } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

interface Props {
  cita: CitaDetalle;
  onCancelar: () => void;
  /** Contenido extra al final (por ejemplo, la confirmación de cancelación) */
  children?: ReactNode;
}

/** Tarjeta pequeña para las citas próximas que no son la más cercana */
export function TarjetaCitaCompacta({ cita, onCancelar, children }: Props) {
  const { bloque, estilista, servicios } = cita;

  return (
    <article className="rounded-2xl bg-superficie p-5 shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <EtiquetaEstado estado={cita.estado} />
        <p className="text-xs font-semibold tracking-[0.06em] text-primario">{codigoCita(cita.id_cita)}</p>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[17px] font-semibold text-marino">
        <CalendarDays className="size-4 text-primario" />
        {formatearFechaLarga(bloque.fecha)}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-[13px] text-marino">
        <Clock className="size-3.5" />
        {formatearHora(bloque.hora_inicio)} - {formatearHora(bloque.hora_fin)} hrs · con {estilista.nombre}
      </p>
      <p className="mt-2 text-[15px] text-gris">{servicios.map((s) => s.nombre_servicio).join(" + ")}</p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link href={`/cliente/mis-citas/${cita.id_cita}`} className="text-sm font-semibold text-primario hover:underline">
          Ver detalle
        </Link>
        <button type="button" onClick={onCancelar} className="text-sm font-semibold text-peligro-texto hover:underline">
          Cancelar cita
        </button>
      </div>

      {children}
    </article>
  );
}
