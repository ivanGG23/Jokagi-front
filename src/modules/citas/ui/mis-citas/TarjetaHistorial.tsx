import { formatearDiaMes, formatearPrecio } from "@/shared/utils/formato";
import { totalesDeServicios } from "../../reglas";
import type { CitaDetalle } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

/** Tarjeta compacta de una cita pasada (completada o cancelada) */
export function TarjetaHistorial({ cita }: { cita: CitaDetalle }) {
  const cancelada = cita.estado === "cancelada";
  const { precio } = totalesDeServicios(cita.servicios);
  const nombres = cita.servicios.map((s) => s.nombre_servicio).join(" + ");

  return (
    <article
      className={`rounded-xl px-4 py-3.5 shadow-[0_1px_8px_rgba(15,42,71,0.06)] ${cancelada ? "bg-superficie/60" : "bg-superficie"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] text-marino">
          {formatearDiaMes(cita.bloque.fecha)}, {cita.bloque.fecha.slice(0, 4)}
        </p>
        <EtiquetaEstado estado={cita.estado} />
      </div>
      <div className="mt-1 flex items-start justify-between gap-3">
        <p className="text-[17px] font-semibold text-marino">{nombres}</p>
        <p className={`shrink-0 text-lg font-semibold ${cancelada ? "text-gris-claro line-through" : "text-marino"}`}>
          {formatearPrecio(precio)}
        </p>
      </div>
      <p className="mt-2 text-[13px] text-gris">con {cita.estilista.nombre}</p>
    </article>
  );
}
