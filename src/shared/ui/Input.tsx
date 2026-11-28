import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string;
  error?: string;
}

export function Input({ etiqueta, error, id, className = "", ...props }: Props) {
  const idCampo = id ?? props.name;
  return (
    <div className={className}>
      <label htmlFor={idCampo} className="mb-1.5 block text-xs font-semibold text-marino">
        {etiqueta}
      </label>
      <input
        id={idCampo}
        className={`w-full rounded-lg bg-crema px-3 py-2.5 text-sm text-marino outline-none placeholder:text-marino/40 focus:ring-2 focus:ring-primario/40 ${
          error ? "ring-1 ring-peligro" : ""
        }`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-peligro">{error}</p>}
    </div>
  );
}
