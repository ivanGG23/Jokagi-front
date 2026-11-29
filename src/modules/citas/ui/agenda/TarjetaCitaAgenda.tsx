// Una cita dentro de la agenda: cliente, servicios, duración, precio
// y el botón para avanzarla (Confirmar o Completar).
import { Check, CheckCheck, Phone } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { formatearHorasMinutos, formatearPrecio } from "@/shared/utils/formato";
import { siguienteEstado, totalesDeServicios } from "../../reglas";
import type { CitaAgenda } from "../../types";
import { EtiquetaEstado } from "../EtiquetaEstado";

interface Props {
  cita: CitaAgenda;
  onAvanzar?: (cita: CitaAgenda) => void;
}

export function TarjetaCitaAgenda({ cita, onAvanzar }: Props) {
  const { duracion, precio } = totalesDeServicios(cita.servicios);
  const cancelada = cita.estado === "cancelada";
  const siguiente = siguienteEstado(cita.estado);

  return (
    <article
      className={`flex-1 rounded-2xl p-5 ${
        cancelada ? "bg-crema-clara text-gris" : "bg-superficie shadow-[0_1px_8px_rgba(15,42,71,0.06)]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className={`font-semibold ${cancelada ? "line-through" : "text-marino"}`}>{cita.cliente.nombre}</p>
          <a
            href={`tel:${cita.cliente.telefono}`}
            className="mt-0.5 inline-flex items-center gap-1 text-sm text-gris hover:text-primario"
          >
            <Phone className="size-3.5" /> {cita.cliente.telefono}
          </a>
        </div>
        <EtiquetaEstado estado={cita.estado} />
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className={`text-sm ${cancelada ? "" : "text-marino"}`}>
            {cita.servicios.map((s) => s.nombre_servicio).join(" · ")}
          </p>
          <p className="mt-1 text-sm text-gris">
            {formatearHorasMinutos(duracion)} · <span className="font-semibold">{formatearPrecio(precio)}</span>
          </p>
        </div>

        {/* Pendiente -> Confirmar · Confirmada -> Completar · las demás no tienen botón */}
        {siguiente && onAvanzar && (
          <Button variante={siguiente === "confirmada" ? "primario" : "oscuro"} onClick={() => onAvanzar(cita)}>
            <span className="inline-flex items-center gap-1.5">
              {siguiente === "confirmada" ? <Check className="size-4" /> : <CheckCheck className="size-4" />}
              {siguiente === "confirmada" ? "Confirmar" : "Completar"}
            </span>
          </Button>
        )}
      </div>
    </article>
  );
}
