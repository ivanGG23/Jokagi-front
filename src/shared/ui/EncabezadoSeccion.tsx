import type { ReactNode } from "react";

interface Props {
  etiqueta?: string; // texto pequeño sobre el título, ej. "Administración Jokagi"
  titulo: string;
  descripcion?: string;
  children?: ReactNode; // botones o acciones a la derecha
}

export function EncabezadoSeccion({ etiqueta, titulo, descripcion, children }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {etiqueta && (
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-primario">{etiqueta}</p>
        )}
        <h1 className="text-3xl font-extrabold">{titulo}</h1>
        {descripcion && <p className="mt-1 max-w-xl text-sm text-marino/70">{descripcion}</p>}
      </div>
      {children}
    </div>
  );
}
