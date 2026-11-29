import { Store, UserRound } from "lucide-react";
// TODO backend: reemplazar por GET /api/citas, /api/disponibilidad y /api/servicios
import { bloquesGeneral, citasGeneral, estilistasGeneral, FECHA_DEMO } from "@/modules/citas/mock";
import { AgendaGeneral } from "@/modules/citas/ui/general/AgendaGeneral";
import { serviciosDePrueba } from "@/modules/servicios/mock";

export default function PaginaAgendaGeneral() {
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4 text-sm">
        <p className="flex items-center gap-2 font-medium">
          <Store size={16} /> Sucursal Roma Norte
        </p>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-celeste px-3 py-1 text-[11px] font-bold uppercase">Modo operativo</span>
          <span className="flex size-8 items-center justify-center rounded-full bg-marino text-white">
            <UserRound size={16} />
          </span>
        </div>
      </div>

      <AgendaGeneral
        estilistas={estilistasGeneral}
        bloques={bloquesGeneral}
        citas={citasGeneral}
        servicios={serviciosDePrueba}
        fechaInicial={FECHA_DEMO}
      />
    </>
  );
}