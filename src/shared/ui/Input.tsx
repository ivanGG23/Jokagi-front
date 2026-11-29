import type { InputHTMLAttributes, ReactNode } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string;
  prefijo?: string; // texto a la izquierda dentro del campo, ej. "$"
  sufijo?: string; // texto a la derecha dentro del campo, ej. "min"
  error?: string;
  ayuda?: ReactNode;
  accionFinal?: ReactNode;
  detalleEtiqueta?: ReactNode;
  estiloRegistro?: boolean;
}

export function Input({ etiqueta, prefijo, sufijo, error, ayuda, accionFinal, detalleEtiqueta, estiloRegistro = false, id, className = "", ...props }: Props) {
  const idCampo = id ?? props.name;
  const descripcion = [props["aria-describedby"], ayuda && `${idCampo}-ayuda`, error && `${idCampo}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
      <label htmlFor={idCampo} className="block text-xs font-semibold text-marino">
        {etiqueta} {props.required && <span className="text-peligro">*</span>}
      </label>
      {detalleEtiqueta}
      </div>
      <div
        className={`flex items-center gap-2 rounded-lg ${estiloRegistro ? "bg-crema-clara" : "bg-crema"} px-3 ${
          error ? "ring-1 ring-peligro" : "focus-within:ring-2 focus-within:ring-primario/40"
        }`}
      >
        {prefijo && <span className="text-sm text-marino/60">{prefijo}</span>}
        <input
          id={idCampo}
          className="min-w-0 w-full bg-transparent py-2.5 text-sm text-marino outline-none placeholder:text-marino/40"
          {...props}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={descripcion}
        />
        {sufijo && <span className="text-xs text-marino/60">{sufijo}</span>}
        {accionFinal && <span className="flex shrink-0 items-center text-gris">{accionFinal}</span>}
      </div>
      {ayuda && <p id={`${idCampo}-ayuda`} className="mt-1.5 flex items-start gap-1 text-[11px] leading-relaxed tracking-wide text-gris">{ayuda}</p>}
      {error && <p id={`${idCampo}-error`} className="mt-1 text-xs text-peligro">{error}</p>}
    </div>
  );
}
