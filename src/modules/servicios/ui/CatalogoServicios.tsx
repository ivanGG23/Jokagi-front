"use client";
// Catálogo del cliente: buscador + tarjetas.
// Aquí vive el estado de la pantalla (lo que se escribe y lo que se elige).
import { useState } from "react";
import { Search } from "lucide-react";
import type { Servicio } from "../types";
import { filtrarServicios } from "../reglas";
import { BarraSeleccion } from "./BarraSeleccion";
import { TarjetaServicio } from "./TarjetaServicio";

interface Props {
  servicios: Servicio[];
}

export function CatalogoServicios({ servicios }: Props) {
  const [busqueda, setBusqueda] = useState("");
  const [elegidos, setElegidos] = useState<number[]>([]);

  const visibles = filtrarServicios(servicios, busqueda);
  const serviciosElegidos = servicios.filter((s) => elegidos.includes(s.id_servicio));

  function alternar(idServicio: number) {
    setElegidos((lista) =>
      lista.includes(idServicio) ? lista.filter((id) => id !== idServicio) : [...lista, idServicio],
    );
  }

  return (
    // pb-32: deja espacio para que la barra de abajo no tape las últimas tarjetas
    <section className={elegidos.length > 0 ? "pb-32" : ""}>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Buscar servicio</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-gris" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar servicio…"
            className="h-12 w-full rounded-full bg-superficie pr-4 pl-11 text-sm text-marino shadow-[0_1px_8px_rgba(15,42,71,0.06)] outline-none placeholder:text-gris-claro focus:ring-2 focus:ring-primario/40"
          />
        </label>
        <p className="text-sm text-gris">
          {visibles.length} {visibles.length === 1 ? "servicio" : "servicios"}
        </p>
      </div>

      {visibles.length === 0 ? (
        <p className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">
          No encontramos servicios con “{busqueda}”.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((s) => (
            <TarjetaServicio
              key={s.id_servicio}
              servicio={s}
              elegido={elegidos.includes(s.id_servicio)}
              onAlternar={() => alternar(s.id_servicio)}
            />
          ))}
        </div>
      )}

      {elegidos.length > 0 && <BarraSeleccion elegidos={serviciosElegidos} onLimpiar={() => setElegidos([])} />}
    </section>
  );
}
