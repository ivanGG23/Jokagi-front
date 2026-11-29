"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { LIMITES, precioANumero, validarServicio, type ErroresServicio } from "../reglas";
import type { DatosServicio, OpcionesImagenServicio, Servicio } from "../types";
import { validarImagenServicio } from "../imagenes";
import { SelectorImagenServicio } from "./SelectorImagenServicio";

interface Props {
  abierto: boolean;
  servicio: Servicio | null; // null = crear uno nuevo
  guardando: boolean;
  errorServidor: string | null;
  erroresServidor?: Record<string, string>;
  onGuardar: (datos: DatosServicio, opciones: OpcionesImagenServicio) => void;
  onCerrar: () => void;
}

export function ModalServicio({ abierto, servicio, guardando, errorServidor, erroresServidor, onGuardar, onCerrar }: Props) {
  return (
    <Modal
      abierto={abierto}
      titulo={servicio ? "Editar servicio" : "Nuevo servicio"}
      subtitulo="Catálogo de servicios"
      onCerrar={guardando ? () => {} : onCerrar}
    >
      <Formulario
        key={servicio?.id_servicio ?? "nuevo"}
        servicio={servicio}
        guardando={guardando}
        errorServidor={errorServidor}
        erroresServidor={erroresServidor}
        onGuardar={onGuardar}
        onCerrar={onCerrar}
      />
    </Modal>
  );
}

function Formulario({ servicio, guardando, errorServidor, erroresServidor, onGuardar, onCerrar }: Omit<Props, "abierto">) {
  const [nombre, setNombre] = useState(servicio?.nombre_servicio ?? "");
  const [duracion, setDuracion] = useState(servicio ? String(servicio.duracion_minutos) : "");
  const [precio, setPrecio] = useState(servicio ? String(servicio.precio) : "");
  const [activo, setActivo] = useState(servicio?.activo ?? true);
  const [errores, setErrores] = useState<ErroresServicio>({});
  const [imagen, setImagen] = useState<File | null>(null);
  const [eliminarImagen, setEliminarImagen] = useState(false);
  const [errorImagen, setErrorImagen] = useState<string | null>(null);

  function seleccionarImagen(evento: ChangeEvent<HTMLInputElement>) {
    const archivo = evento.currentTarget.files?.[0];
    if (!archivo) return;
    const error = validarImagenServicio(archivo);
    setErrorImagen(error);
    setImagen(error ? null : archivo);
    if (!error) setEliminarImagen(false);
    evento.currentTarget.value = "";
  }

  function alEnviar(e: FormEvent) {
    e.preventDefault();
    if (guardando) return;
    const encontrados = validarServicio({ nombre, duracion, precio });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0 || errorImagen) return;
    onGuardar({
      nombre_servicio: nombre.trim(),
      duracion_minutos: Number(duracion),
      precio: precioANumero(precio),
      activo,
    }, { imagen, eliminarImagen });
  }

  return (
    <form onSubmit={alEnviar} noValidate aria-busy={guardando}>
      <fieldset disabled={guardando} className="min-w-0 space-y-4 border-0 p-0">
      <Input
        etiqueta="Nombre del servicio"
        name="nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        maxLength={LIMITES.nombreMax}
        error={errores.nombre ?? erroresServidor?.nombre_servicio}
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          etiqueta="Duración"
          name="duracion"
          inputMode="numeric"
          sufijo="min"
          value={duracion}
          onChange={(e) => setDuracion(e.target.value)}
          error={errores.duracion ?? erroresServidor?.duracion_minutos}
          required
        />
        <Input
          etiqueta="Precio"
          name="precio"
          inputMode="decimal"
          prefijo="$"
          sufijo="MXN"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          error={errores.precio ?? erroresServidor?.precio}
          required
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={activo}
          onChange={(e) => setActivo(e.target.checked)}
          className="h-4 w-4 accent-primario"
        />
        Activo (visible para los clientes al agendar)
      </label>

      <SelectorImagenServicio actual={servicio?.imagen_url} archivo={imagen} eliminar={eliminarImagen}
        error={errorImagen ?? erroresServidor?.imagen ?? erroresServidor?.eliminar_imagen} onSeleccionar={seleccionarImagen}
        onQuitar={() => {
          if (imagen) setImagen(null);
          else setEliminarImagen(true);
          setErrorImagen(null);
        }}
        onRestaurar={() => { setImagen(null); setEliminarImagen(false); setErrorImagen(null); }} />

      {errorServidor && (
        <p role="alert" className="rounded-lg bg-peligro/10 px-3 py-2 text-sm text-peligro">
          {errorServidor}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button variante="suave" onClick={onCerrar}>
          Cancelar
        </Button>
        <Button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar cambios"}
        </Button>
      </div>
      </fieldset>
    </form>
  );
}
