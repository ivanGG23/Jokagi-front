// Tres tarjetas con los números de la disponibilidad.
import type { ReactNode } from "react";
import { CalendarCheck, CalendarClock, Hourglass } from "lucide-react";
import { formatearHorasMinutos } from "@/shared/utils/formato";

interface Props {
  libres: number;
  reservados: number;
  minutosLibres: number;
}

export function ResumenDisponibilidad({ libres, reservados, minutosLibres }: Props) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Tarjeta icono={<CalendarCheck className="size-5" />} titulo="Bloques libres" valor={String(libres)} />
      <Tarjeta icono={<CalendarClock className="size-5" />} titulo="Reservados" valor={String(reservados)} />
      <Tarjeta
        icono={<Hourglass className="size-5" />}
        titulo="Tiempo libre"
        valor={minutosLibres > 0 ? formatearHorasMinutos(minutosLibres) : "0h"}
      />
    </div>
  );
}

function Tarjeta({ icono, titulo, valor }: { icono: ReactNode; titulo: string; valor: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-superficie p-5 shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
      <span className="flex size-11 items-center justify-center rounded-full bg-celeste text-primario">{icono}</span>
      <div>
        <p className="text-sm text-gris">{titulo}</p>
        <p className="text-2xl font-bold text-marino">{valor}</p>
      </div>
    </div>
  );
}
