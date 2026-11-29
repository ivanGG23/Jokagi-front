import type { ReactNode } from "react";

interface Props {
  /** Texto pequeño azul en mayúsculas, ej. "Equipo profesional" */
  etiqueta: string;
  titulo: string;
  icono?: ReactNode;
  /** Texto o controles a la derecha, ej. "Disponibles para tu agenda" */
  extra?: ReactNode;
}

/** Encabezado de un bloque DENTRO de la página (el título de la página es EncabezadoSeccion). */
export function TituloBloque({ etiqueta, titulo, icono, extra }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-primario">
          {icono}
          {etiqueta}
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-marino">{titulo}</h2>
      </div>
      {extra && <div className="pb-1 text-sm text-gris">{extra}</div>}
    </div>
  );
}
