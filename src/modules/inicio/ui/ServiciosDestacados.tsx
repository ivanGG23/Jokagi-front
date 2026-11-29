import Link from "next/link";
import type { Servicio } from "@/modules/servicios/types";
import { TarjetaServicioDestacado } from "@/modules/servicios/ui/TarjetaServicioDestacado";
import type { PresentacionServicio } from "../contenido";

export function ServiciosDestacados({ servicios, presentaciones, error }: { servicios: Servicio[]; presentaciones: PresentacionServicio[]; error?: string | null }) {
  const activos = servicios.filter((s) => s.activo);
  const ids = new Set(presentaciones.map((p) => p.idServicio));
  const destacados = [
    ...presentaciones.flatMap((p) => activos.filter((s) => s.id_servicio === p.idServicio)),
    ...activos.filter((s) => !ids.has(s.id_servicio)),
  ].slice(0, 4);
  return (
    <section id="servicios" aria-labelledby="titulo-servicios" className="scroll-mt-8 py-12 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-semibold tracking-[0.12em] text-primario">MENÚ DE CUIDADO PERSONAL</p>
          <h2 id="titulo-servicios" className="mt-2 text-3xl font-semibold tracking-tight">Servicios más solicitados</h2></div>
        <Link href="/cliente/servicios" className="text-xs font-medium text-primario hover:underline">Ver todos los servicios</Link>
      </div>
      {error ? <p role="alert" className="mt-8 rounded-xl bg-crema p-6 text-sm text-gris">{error}</p> : destacados.length === 0 ? (
        <p className="mt-8 rounded-xl bg-crema p-6 text-sm text-gris">Pronto encontrarás aquí nuestros servicios disponibles.</p>
      ) : (
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {destacados.map((servicio) => {
          const presentacion = presentaciones.find((p) => p.idServicio === servicio.id_servicio);
          return <TarjetaServicioDestacado key={servicio.id_servicio} servicio={servicio}
            etiqueta={presentacion?.etiqueta ?? "JOKAGI"} descripcion={presentacion?.descripcion ?? "Conoce este servicio y elige el mejor horario para tu próxima visita."} />;
        })}
      </div>
      )}
    </section>
  );
}
