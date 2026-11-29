import { CalendarX, UserRoundCog } from "lucide-react";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { Avatar } from "@/shared/ui/Avatar";
import { Button } from "@/shared/ui/Button";
import { formatearHora, horaAMinutos } from "@/shared/utils/formato";
import { turnoDelDia } from "../../reglas";
import type { CitaAgenda, Estilista } from "../../types";

interface Props {
  estilistas: Estilista[];
  bloques: BloqueDisponibilidad[]; // solo los del día
  citas: CitaAgenda[]; // todas las del día, sin filtrar por estado
}

export function PanelDisponibilidad({ estilistas, bloques, citas }: Props) {
  const ocupados = new Set(citas.filter((c) => c.estado !== "cancelada").map((c) => c.bloque.id_disponibilidad));
  const turnos = estilistas.flatMap((estilista) => {
    const turno = turnoDelDia(bloques.filter((b) => b.id_estilista === estilista.id_estilista), ocupados);
    return turno ? [{ estilista, ...turno }] : [];
  });

  return (
    <aside className="rounded-2xl bg-superficie p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <UserRoundCog size={16} className="text-primario" /> Disponibilidad del día
        </h2>
        <span className="rounded-full bg-crema px-2 py-0.5 text-[10px] font-bold">{turnos.length} activos</span>
      </div>
      <p className="mt-2 text-xs text-gris">Consulta y ajusta turnos extraordinarios o bloqueos de agenda en tiempo real.</p>

      <ul className="mt-3 space-y-2">
        {turnos.map(({ estilista, inicio, fin, citas: total, porcentaje }) => {
          const esTarde = horaAMinutos(inicio) >= 11 * 60;
          return (
            <li key={estilista.id_estilista} className="rounded-xl bg-crema-clara p-3 text-xs">
              <div className="mb-2 flex items-center gap-2">
                <Avatar nombre={estilista.nombre} foto={estilista.foto} tamano={24} />
                <p className="flex-1 text-sm font-bold">{estilista.nombre}</p>
                <span className={`size-2 rounded-full ${esTarde ? "bg-alerta" : "bg-exito"}`} />
              </div>
              <p className="flex justify-between gap-2">
                <span className="text-gris">{esTarde ? "Turno tarde:" : "Turno regular:"}</span>
                <span className="font-mono">{formatearHora(inicio)} - {formatearHora(fin)}</span>
              </p>
              <p className="mt-1 flex justify-between gap-2">
                <span className="text-gris">Ocupación de citas:</span>
                <span className="font-semibold text-primario">{porcentaje}% ({total} {total === 1 ? "cita" : "citas"})</span>
              </p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-piedra">
                <div className="h-full bg-primario" style={{ width: `${porcentaje}%` }} />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-crema p-2.5">
        <p className="flex items-center gap-2 text-xs font-bold">
          <CalendarX size={14} /> Bloquear horario
        </p>
        {/* TODO: abrir la configuración de bloqueos */}
        <Button variante="blanco">Configurar</Button>
      </div>
    </aside>
  );
}