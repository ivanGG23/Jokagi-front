"use client";

import { Plus, Search } from "lucide-react";
import { Button } from "@/shared/ui/Button";

interface Props {
  busqueda: string;
  onBuscar: (texto: string) => void;
  onAgregar: () => void;
}

export function BarraServicios({ busqueda, onBuscar, onAgregar }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="flex min-w-60 flex-1 items-center gap-2 rounded-lg bg-crema px-3">
        <Search size={16} className="text-marino/50" />
        <input
          type="search"
          value={busqueda}
          onChange={(e) => onBuscar(e.target.value)}
          placeholder="Buscar servicio por nombre..."
          aria-label="Buscar servicio"
          className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-marino/40"
        />
      </div>
      <Button onClick={onAgregar}>
        <Plus size={16} /> Agregar servicio
      </Button>
    </div>
  );
}