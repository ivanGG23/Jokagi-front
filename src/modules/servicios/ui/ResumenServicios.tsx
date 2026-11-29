import { formatearDuracion, formatearPrecio } from "@/shared/utils/formato";
import { duracionPromedio, precioPromedio } from "../reglas";
import type { Servicio } from "../types";

export function ResumenServicios({ servicios }: { servicios: Servicio[] }) {
  const activos = servicios.filter((s) => s.activo);
  const tarjetas = [
    { titulo: "Servicios activos", valor: String(activos.length) },
    { titulo: "Duración promedio", valor: formatearDuracion(duracionPromedio(activos)) },
    { titulo: "Precio medio", valor: formatearPrecio(precioPromedio(activos)) },
  ];
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3">
      {tarjetas.map((t) => (
        <div key={t.titulo} className="rounded-2xl bg-celeste p-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-primario">{t.titulo}</p>
          <p className="mt-1 text-2xl font-extrabold">{t.valor}</p>
        </div>
      ))}
    </div>
  );
}