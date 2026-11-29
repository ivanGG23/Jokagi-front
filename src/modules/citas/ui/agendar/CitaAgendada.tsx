import Link from "next/link";
import { CircleCheckBig } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { clasesBoton } from "@/shared/ui/Button";
import { formatearFechaLarga, formatearHora } from "@/shared/utils/formato";
import type { Estilista } from "../../types";

interface Props {
  bloque: BloqueDisponibilidad;
  estilista: Estilista;
}

/** Pantalla de éxito después de confirmar la cita */
export function CitaAgendada({ bloque, estilista }: Props) {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <CircleCheckBig className="mx-auto size-14 text-primario" />
      <h1 className="mt-6 text-3xl font-semibold text-marino">¡Tu cita quedó agendada!</h1>
      <p className="mt-3 text-gris">
        {formatearFechaLarga(bloque.fecha)}, de {formatearHora(bloque.hora_inicio)} a {formatearHora(bloque.hora_fin)} hrs
        con {estilista.nombre}.
      </p>
      <Link href="/cliente/mis-citas" className={clasesBoton("primario", "mt-8", "pildora")}>
        Ver mis citas
      </Link>
    </div>
  );
}
