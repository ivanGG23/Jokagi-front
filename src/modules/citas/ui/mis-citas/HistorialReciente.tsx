import type { CitaDetalle } from "../../types";
import { TarjetaHistorial } from "./TarjetaHistorial";

/** Columna derecha con las últimas visitas del cliente (máximo 3) */
export function HistorialReciente({ citas }: { citas: CitaDetalle[] }) {
  const ultimas = citas.slice(0, 3);
  if (ultimas.length === 0) return null;

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-marino">Historial reciente</h2>
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-gris">
          {ultimas.length === 1 ? "Última visita" : `Últimas ${ultimas.length} visitas`}
        </p>
      </div>
      <div className="space-y-2">
        {ultimas.map((c) => (
          <TarjetaHistorial key={c.id_cita} cita={c} />
        ))}
      </div>
    </section>
  );
}
