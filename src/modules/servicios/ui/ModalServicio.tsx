"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { LIMITES, precioANumero, validarServicio, type ErroresServicio } from "../reglas";
import type { DatosServicio, Servicio } from "../types";

interface Props {
  abierto: boolean;
  servicio: Servicio | null; // null = crear uno nuevo
  guardando: boolean;
  errorServidor: string | null;
  onGuardar: (datos: DatosServicio) => void;
  onCerrar: () => void;
}

export function ModalServicio({ abierto, servicio, guardando, errorServidor, onGuardar, onCerrar }: Props) {
  return (
    <Modal
      abierto={abierto}
      titulo={servicio ? "Editar servicio" : "Nuevo servicio"}
      subtitulo="Catálogo de servicios"
      onCerrar={onCerrar}
    >
      <Formulario
        key={servicio?.id_servicio ?? "nuevo"}
        servicio={servicio}
        guardando={guardando}
        errorServidor={errorServidor}
        onGuardar={onGuardar}
        onCerrar={onCerrar}
      />
    </Modal>
  );
}

function Formulario({ servicio, guardando, errorServidor, onGuardar, onCerrar }: Omit<Props, "abierto">) {
  const [nombre, setNombre] = useState(servicio?.nombre_servicio ?? "");
  const [duracion, setDuracion] = useState(servicio ? String(servicio.duracion_minutos) : "");
  const [precio, setPrecio] = useState(servicio ? String(servicio.precio) : "");
  const [activo, setActivo] = useState(servicio?.activo ?? true);
  const [errores, setErrores] = useState<ErroresServicio>({});

  function alEnviar(e: FormEvent) {
    e.preventDefault();
    const encontrados = validarServicio({ nombre, duracion, precio });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    onGuardar({
      nombre_servicio: nombre.trim(),
      duracion_minutos: Number(duracion),
      precio: precioANumero(precio),
      activo,
    });
  }

  return (
    <form onSubmit={alEnviar} noValidate className="space-y-4">
      <Input
        etiqueta="Nombre del servicio"
        name="nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        maxLength={LIMITES.nombreMax}
        error={errores.nombre}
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
          error={errores.duracion}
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
          error={errores.precio}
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
    </form>
  );
}