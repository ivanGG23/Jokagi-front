"use client";

import { Search, UserPlus } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { ROLES, type FiltroRol } from "../reglas";

interface Props {
  busqueda: string;
  filtro: FiltroRol;
  conteos: Record<FiltroRol, number>;
  onBuscar: (texto: string) => void;
  onFiltrar: (filtro: FiltroRol) => void;
  onNuevo: () => void;
}

export function BarraUsuarios({ busqueda, filtro, conteos, onBuscar, onFiltrar, onNuevo }: Props) {
  const pestañas: { valor: FiltroRol; texto: string }[] = [
    { valor: "todos", texto: "Todos" },
    ...ROLES.map((r) => ({ valor: r.valor, texto: r.plural })),
  ];

  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="flex min-w-60 flex-1 items-center gap-2 rounded-lg bg-crema px-3">
        <Search size={16} className="text-marino/50" />
        <input
          type="search"
          value={busqueda}
          onChange={(e) => onBuscar(e.target.value)}
          placeholder="Buscar por nombre, correo o teléfono..."
          aria-label="Buscar usuario"
          className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-marino/40"
        />
      </div>
      <div className="flex gap-1 rounded-lg bg-crema p-1" role="tablist" aria-label="Filtrar por rol">
        {pestañas.map((p) => (
          <button
            key={p.valor}
            type="button"
            role="tab"
            aria-selected={filtro === p.valor}
            onClick={() => onFiltrar(p.valor)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              filtro === p.valor ? "bg-celeste text-marino" : "text-marino/70 hover:bg-white"
            }`}
          >
            {p.texto} <span className="text-marino/50">({conteos[p.valor]})</span>
          </button>
        ))}
      </div>
      <Button onClick={onNuevo}>
        <UserPlus size={16} /> Nuevo usuario
      </Button>
    </div>
  );
}