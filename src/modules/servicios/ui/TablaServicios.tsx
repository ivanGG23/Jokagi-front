import { formatearDuracion, formatearPrecio } from "@/shared/utils/formato";
import type { Servicio } from "../types";
import { ImageIcon } from "lucide-react";
import { ImagenOpcional } from "@/shared/ui/ImagenOpcional";

interface Props {
  servicios: Servicio[];
  cargando: boolean;
  error: string | null;
  hayBusqueda: boolean;
  onEditar: (servicio: Servicio) => void;
}

const COLUMNAS = "grid grid-cols-[1fr_110px_130px_80px] items-center gap-3 px-5";

export function TablaServicios({ servicios, cargando, error, hayBusqueda, onEditar }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className={`${COLUMNAS} bg-crema py-3 text-[11px] font-bold uppercase tracking-wide text-marino/70`}>
        <span>Servicio</span>
        <span>Duración</span>
        <span>Precio</span>
        <span className="text-right">Acción</span>
      </div>

      {cargando && <p className="px-5 py-10 text-center text-sm text-marino/60">Cargando servicios...</p>}
      {!cargando && error && <p className="px-5 py-10 text-center text-sm text-peligro">{error}</p>}
      {!cargando && !error && servicios.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-marino/60">
          {hayBusqueda ? "Ningún servicio coincide con la búsqueda." : "Todavía no hay servicios registrados."}
        </p>
      )}

      {!cargando &&
        !error &&
        servicios.map((s) => (
          <div key={s.id_servicio} className={`${COLUMNAS} border-t border-crema py-4 text-sm`}>
            <div className={`flex items-center gap-3 ${s.activo ? "" : "opacity-50"}`}>
              <ImagenOpcional src={s.imagen_url} alt={s.nombre_servicio} className="size-12 shrink-0 rounded-lg bg-crema-clara"
                respaldo={<span className="flex h-full items-center justify-center text-gris"><ImageIcon size={18} aria-hidden /></span>} />
              <div>
              <p className="font-semibold">{s.nombre_servicio}</p>
              {!s.activo && (
                <span className="mt-1 inline-block rounded-full bg-crema px-2 py-0.5 text-[10px] font-bold uppercase">
                  Inactivo
                </span>
              )}
              </div>
            </div>
            <span className={s.activo ? "" : "opacity-50"}>{formatearDuracion(s.duracion_minutos)}</span>
            <span className={`font-semibold ${s.activo ? "" : "opacity-50"}`}>{formatearPrecio(s.precio)}</span>
            <button
              type="button"
              onClick={() => onEditar(s)}
              className="justify-self-end text-sm font-semibold text-primario hover:underline"
            >
              Editar
            </button>
          </div>
        ))}
    </div>
  );
}
