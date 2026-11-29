"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { ImageIcon } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { ImagenOpcional } from "@/shared/ui/ImagenOpcional";
import { TIPOS_IMAGEN_SERVICIO } from "../imagenes";

interface Props {
  actual?: string | null;
  archivo: File | null;
  eliminar: boolean;
  error?: string | null;
  onSeleccionar: (evento: ChangeEvent<HTMLInputElement>) => void;
  onQuitar: () => void;
  onRestaurar: () => void;
}

function VistaArchivo({ archivo }: { archivo: File }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const temporal = URL.createObjectURL(archivo);
    // La URL es un recurso externo con su propio ciclo de vida.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(temporal);
    return () => URL.revokeObjectURL(temporal);
  }, [archivo]);
  return <ImagenOpcional src={url} alt="Vista previa de la imagen seleccionada" className="h-32 w-full rounded-lg bg-crema" respaldo={<span className="sr-only">Preparando vista previa</span>} />;
}

export function SelectorImagenServicio({ actual, archivo, eliminar, error, onSeleccionar, onQuitar, onRestaurar }: Props) {
  return (
    <div className="space-y-2">
      <label htmlFor="imagen-servicio" className="block text-xs font-semibold">Imagen del servicio <span className="font-normal text-gris">(opcional)</span></label>
      {archivo ? <VistaArchivo key={`${archivo.name}-${archivo.lastModified}`} archivo={archivo} /> : (
        <ImagenOpcional src={eliminar ? null : actual} alt="Imagen actual del servicio" className="h-32 w-full rounded-lg bg-crema-clara"
          respaldo={<div className="flex h-full items-center justify-center gap-2 text-xs text-gris"><ImageIcon size={22} aria-hidden />{eliminar ? "La imagen se quitará al guardar" : "Sin imagen"}</div>} />
      )}
      <input id="imagen-servicio" name="imagen" type="file" accept={TIPOS_IMAGEN_SERVICIO.join(",")} onChange={onSeleccionar}
        aria-invalid={Boolean(error)} aria-describedby={`imagen-ayuda${error ? " imagen-error" : ""}`}
        className="block w-full text-xs text-gris file:mr-3 file:rounded-lg file:border-0 file:bg-crema file:px-3 file:py-2 file:font-semibold file:text-marino" />
      <p id="imagen-ayuda" className="text-[11px] text-gris">JPEG, PNG o WebP. Máximo 5 MiB. Los cambios se aplican al guardar el servicio.</p>
      {archivo && <p className="truncate text-xs text-gris">Seleccionada: {archivo.name}</p>}
      <div className="flex flex-wrap gap-2">
        {(archivo || (actual && !eliminar)) && <Button variante="suave" onClick={onQuitar}>{archivo ? "Cancelar selección" : "Quitar imagen"}</Button>}
        {eliminar && <Button variante="suave" onClick={onRestaurar}>Conservar imagen actual</Button>}
        {error && !archivo && <Button variante="suave" onClick={onRestaurar}>Descartar archivo inválido</Button>}
      </div>
      {error && <p id="imagen-error" role="alert" className="text-xs text-peligro">{error}</p>}
    </div>
  );
}
