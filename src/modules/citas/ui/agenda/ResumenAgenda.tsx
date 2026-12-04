// Tres tarjetas con los números del día. "Por confirmar" cuenta las citas de todos los días.
import type { ReactNode } from "react";
import { CalendarCheck, Clock, Wallet } from "lucide-react";
import { formatearPrecio } from "@/shared/utils/formato";

interface Props {
  citas: number;
  porConfirmar: number; // pendientes del día que se está viendo
  porConfirmarTotal: number; // pendientes de todos los días
  ingreso: number;
}

export function ResumenAgenda({ citas, porConfirmar, porConfirmarTotal, ingreso }: Props) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Tarjeta icono={<CalendarCheck className="size-5" />} titulo="Citas del día" valor={String(citas)} />
      <Tarjeta
        icono={<Clock className="size-5" />}
        titulo="Por confirmar (todos los días)"
        valor={String(porConfirmarTotal)}
        nota={`${porConfirmar} en este día`}
      />
      <Tarjeta icono={<Wallet className="size-5" />} titulo="Ingreso estimado" valor={formatearPrecio(ingreso)} />
    </div>
  );
}

function Tarjeta({ icono, titulo, valor, nota }: { icono: ReactNode; titulo: string; valor: string; nota?: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-superficie p-5 shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
      <span className="flex size-11 items-center justify-center rounded-full bg-celeste text-primario">{icono}</span>
      <div>
        <p className="text-sm text-gris">{titulo}</p>
        <p className="text-2xl font-bold text-marino">{valor}</p>
        {nota && <p className="text-xs text-gris">{nota}</p>}
      </div>
    </div>
  );
}