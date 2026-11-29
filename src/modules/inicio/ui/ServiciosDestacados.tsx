import Link from "next/link";
import type { Servicio } from "@/modules/servicios/types";
import { TarjetaServicioDestacado } from "@/modules/servicios/ui/TarjetaServicioDestacado";
import type { PresentacionServicio } from "../contenido";

export function ServiciosDestacados({ servicios, presentaciones }: { servicios: Servicio[]; presentaciones: PresentacionServicio[] }) {
  return (
    <section id="servicios" aria-labelledby="titulo-servicios" className="scroll-mt-8 py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-semibold tracking-[0.12em] text-primario">MENÚ DE CUIDADO PERSONAL</p>
          <h2 id="titulo-servicios" className="mt-2 text-3xl font-semibold tracking-tight">Servicios más solicitados</h2></div>
        <Link href="/cliente/servicios" className="text-xs font-medium text-primario hover:underline">Ver todos los servicios</Link>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {presentaciones.map(({ idServicio, ...presentacion }) => {
          const servicio = servicios.find((s) => s.id_servicio === idServicio && s.activo);
          return servicio ? <TarjetaServicioDestacado key={idServicio} servicio={servicio} {...presentacion} /> : null;
        })}
      </div>
    </section>
  );
}
