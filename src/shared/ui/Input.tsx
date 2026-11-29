import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string;
  prefijo?: string; // texto a la izquierda dentro del campo, ej. "$"
  sufijo?: string; // texto a la derecha dentro del campo, ej. "min"
  error?: string;
}

export function Input({ etiqueta, prefijo, sufijo, error, id, className = "", ...props }: Props) {
  const idCampo = id ?? props.name;
  return (
    <div className={className}>
      <label htmlFor={idCampo} className="mb-1.5 block text-xs font-semibold text-marino">
        {etiqueta} {props.required && <span className="text-peligro">*</span>}
      </label>
      <div
        className={`flex items-center gap-2 rounded-lg bg-crema px-3 ${
          error ? "ring-1 ring-peligro" : "focus-within:ring-2 focus-within:ring-primario/40"
        }`}
      >
        {prefijo && <span className="text-sm text-marino/60">{prefijo}</span>}
        <input
          id={idCampo}
          className="w-full bg-transparent py-2.5 text-sm text-marino outline-none placeholder:text-marino/40"
          {...props}
        />
        {sufijo && <span className="text-xs text-marino/60">{sufijo}</span>}
      </div>
      {error && <p className="mt-1 text-xs text-peligro">{error}</p>}
    </div>
  );
}