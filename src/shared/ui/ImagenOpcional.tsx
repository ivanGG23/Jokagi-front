"use client";

import { useState, type ReactNode } from "react";

interface Props {
  src?: string | null;
  alt: string;
  className?: string;
  respaldo: ReactNode;
  prioritaria?: boolean;
}

/** Acepta una URL futura de Storage y conserva el diseño si falta o no puede cargarse. */
export function ImagenOpcional({ src, alt, className = "", respaldo, prioritaria = false }: Props) {
  const [urlFallida, setUrlFallida] = useState<string | null>(null);
  const mostrarImagen = Boolean(src && src !== urlFallida);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {mostrarImagen ? (
        // URLs externas opcionales: imagen nativa para admitir Storage sin configurar aún su dominio.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src!} alt={alt} className="absolute inset-0 h-full w-full object-cover"
          loading={prioritaria ? "eager" : "lazy"} decoding="async" onError={() => setUrlFallida(src!)} />
      ) : respaldo}
    </div>
  );
}
