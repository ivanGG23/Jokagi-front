// Barra fija abajo: resumen de lo elegido y botón para ir a Agendar.
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import type { Servicio } from "../types";
import { totalesDeServicios } from "@/modules/citas/reglas";
import { clasesBoton } from "@/shared/ui/Button";
import { formatearHorasMinutos, formatearPrecio } from "@/shared/utils/formato";

interface Props {
  elegidos: Servicio[];
  onLimpiar: () => void;
}

export function BarraSeleccion({ elegidos, onLimpiar }: Props) {
  const { duracion, precio } = totalesDeServicios(elegidos);
  // Agendar recibe los servicios en la URL: /cliente/agendar?servicios=1,3
  const destino = `/cliente/agendar?servicios=${elegidos.map((s) => s.id_servicio).join(",")}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-borde bg-superficie/95 shadow-[0_-6px_20px_-8px_rgba(15,42,71,0.2)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLimpiar}
            aria-label="Quitar todos los servicios"
            className="flex size-9 items-center justify-center rounded-full bg-crema text-marino hover:bg-piedra"
          >
            <X className="size-4" />
          </button>
          <div>
            <p className="text-sm font-semibold text-marino">
              {elegidos.length} {elegidos.length === 1 ? "servicio" : "servicios"} · {formatearHorasMinutos(duracion)}
            </p>
            <p className="text-lg font-bold text-marino">{formatearPrecio(precio)}</p>
          </div>
        </div>
        <Link href={destino} className={clasesBoton("primario", "max-sm:w-full", "pildora")}>
          <span className="inline-flex items-center gap-2">
            Agendar con estos <ArrowRight className="size-4" />
          </span>
        </Link>
      </div>
    </div>
  );
}
