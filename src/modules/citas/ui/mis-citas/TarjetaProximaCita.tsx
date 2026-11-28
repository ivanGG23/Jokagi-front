import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarDays, CalendarX2, Clock, MapPin, ReceiptText, Sparkles } from "lucide-react";
import { Avatar } from "@/shared/ui/Avatar";
import { formatearFechaLarga, formatearHora, formatearPrecio } from "@/shared/utils/formato";
import { codigoCita, totalesDeServicios } from "../../reglas";
import type { CitaDetalle } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

interface Props {
  cita: CitaDetalle;
  onCancelar: () => void;
  /** Contenido extra al final de la tarjeta (por ejemplo, la confirmación de cancelación) */
  children?: ReactNode;
}

/** Tarjeta grande con la próxima cita del cliente */
export function TarjetaProximaCita({ cita, onCancelar, children }: Props) {
  const { bloque, estilista, servicios } = cita;
  const { duracion, precio } = totalesDeServicios(servicios);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-marino">
          {cita.estado === "confirmada" ? "Próxima visita confirmada" : "Próxima visita"}
        </h2>
        <p className="shrink-0 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.06em] text-primario">
          Código: {codigoCita(cita.id_cita)}
        </p>
      </div>

      <article className="rounded-3xl bg-superficie p-6 shadow-[0_4px_20px_-8px_rgba(15,42,71,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <EtiquetaEstado estado={cita.estado} variante="destacada" />
          <p className="flex items-center gap-1.5 text-[13px] text-marino">
            <MapPin className="size-4" />
            Colonia Roma Norte, CDMX
          </p>
        </div>

        {/* Estilista + fecha */}
        <div className="mt-6 flex flex-col gap-4 rounded-xl bg-crema p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar nombre={estilista.nombre} foto={estilista.foto} tamano={64} />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primario">Especialista asignado</p>
              <p className="text-[17px] font-semibold text-marino">{estilista.nombre}</p>
              <p className="truncate text-[13px] text-gris">{estilista.especialidad}</p>
            </div>
          </div>
          <div className="shrink-0 rounded-lg bg-superficie px-4 py-2.5 sm:text-right">
            <p className="flex items-center gap-1.5 text-[17px] font-semibold text-marino sm:justify-end">
              <CalendarDays className="size-4 text-primario" />
              {formatearFechaLarga(bloque.fecha)}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-marino sm:justify-end">
              <Clock className="size-3.5" />
              {formatearHora(bloque.hora_inicio)} - {formatearHora(bloque.hora_fin)} hrs{" "}
              <strong className="font-semibold">({duracion} min)</strong>
            </p>
          </div>
        </div>

        {/* Servicios */}
        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.06em] text-gris">Tratamientos reservados</p>
        <ul className="mt-2 space-y-1.5">
          {servicios.map((s) => (
            <li key={s.id_servicio} className="flex items-center gap-3 rounded-lg bg-crema px-3 py-3">
              <Sparkles className="size-5 shrink-0 text-primario" />
              <p className="min-w-0 flex-1 text-[15px] font-semibold text-marino">{s.nombre_servicio}</p>
              <p className="shrink-0 text-lg font-semibold text-marino">{formatearPrecio(s.precio)}</p>
            </li>
          ))}
        </ul>

        {/* Total */}
        <div className="mt-3 flex items-center justify-between rounded-lg bg-noche px-4 py-3 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-celeste">Total a pagar en estudio</p>
          <p className="text-2xl font-semibold">{formatearPrecio(precio)}</p>
        </div>

        {/* Acciones */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/cliente/mis-citas/${cita.id_cita}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-piedra px-6 text-[15px] font-semibold text-marino transition hover:bg-borde"
          >
            <ReceiptText className="size-4" />
            Ver detalle completo
          </Link>
          <button
            type="button"
            onClick={onCancelar}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-peligro-suave/50 px-6 text-[15px] font-semibold text-peligro-texto transition hover:bg-peligro-suave"
          >
            <CalendarX2 className="size-4" />
            Cancelar cita
          </button>
        </div>

        {children}
      </article>
    </section>
  );
}
