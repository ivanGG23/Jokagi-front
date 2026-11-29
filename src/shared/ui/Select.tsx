import type { SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  etiqueta: string;
  opciones: { valor: string; texto: string }[];
  error?: string;
}

export function Select({ etiqueta, opciones, error, id, className = "", ...props }: Props) {
  const idCampo = id ?? props.name;
  return (
    <div className={className}>
      <label htmlFor={idCampo} className="mb-1.5 block text-xs font-semibold text-marino">
        {etiqueta}
      </label>
      <select
        id={idCampo}
        className={`w-full rounded-lg bg-crema px-3 py-2.5 text-sm text-marino outline-none disabled:opacity-60 ${
          error ? "ring-1 ring-peligro" : "focus:ring-2 focus:ring-primario/40"
        }`}
        {...props}
      >
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.texto}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-peligro">{error}</p>}
    </div>
  );
}