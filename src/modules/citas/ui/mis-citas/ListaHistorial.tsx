import type { CitaDetalle } from "../../types";
import { TarjetaHistorial } from "./TarjetaHistorial";

/** Contenido de la pestaña "Historial": todas las citas pasadas */
export function ListaHistorial({ citas }: { citas: CitaDetalle[] }) {
  return (
    <section className="mt-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-marino">Todas tus visitas</h2>
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-gris">
          {citas.length} {citas.length === 1 ? "visita" : "visitas"}
        </p>
      </div>

      {citas.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {citas.map((c) => (
            <TarjetaHistorial key={c.id_cita} cita={c} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-superficie p-6 text-[15px] text-gris shadow-[0_1px_8px_rgba(15,42,71,0.06)]">
          Todavía no tienes visitas anteriores.
        </p>
      )}
    </section>
  );
}
