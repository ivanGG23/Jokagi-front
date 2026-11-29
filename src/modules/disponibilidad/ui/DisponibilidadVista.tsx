"use client";
// Pantalla "Mi disponibilidad": guarda la lista de bloques de la estilista.
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { BloqueDisponibilidad } from "../types";
import { resumenBloques, type BloqueNuevo } from "../reglas";
import { formatearFechaCorta, formatearHora } from "@/shared/utils/formato";
import { CrearHorarios } from "./CrearHorarios";
import { ListaBloques } from "./ListaBloques";
import { ResumenDisponibilidad } from "./ResumenDisponibilidad";

interface Props {
  idEstilista: number;
  bloquesIniciales: BloqueDisponibilidad[];
}

interface Aviso {
  texto: string;
  borrado?: BloqueDisponibilidad; // si existe, el aviso muestra "Deshacer"
}

export function DisponibilidadVista({ idEstilista, bloquesIniciales }: Props) {
  const [bloques, setBloques] = useState(bloquesIniciales);
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const resumen = resumenBloques(bloques);

  const crear = (nuevos: BloqueNuevo[]) => {
    // TODO backend: POST /api/disponibilidad con la lista de bloques nuevos
    //   (la BD les pone el id y valida que no se traslapen)
    setBloques((actuales) => {
      let siguienteId = Math.max(0, ...actuales.map((b) => b.id_disponibilidad)) + 1;
      const conId = nuevos.map((n) => ({
        ...n,
        id_disponibilidad: siguienteId++,
        id_estilista: idEstilista,
        estado: "disponible" as const,
      }));
      return [...actuales, ...conId];
    });
    setAviso({ texto: `Se crearon ${nuevos.length} ${nuevos.length === 1 ? "bloque" : "bloques"}.` });
  };

  const borrar = (bloque: BloqueDisponibilidad) => {
    // TODO backend: DELETE /api/disponibilidad/:id (la BD rechaza borrar un bloque reservado)
    setBloques((actuales) => actuales.filter((b) => b.id_disponibilidad !== bloque.id_disponibilidad));
    setAviso({
      texto: `Se borró el bloque de ${formatearHora(bloque.hora_inicio)} – ${formatearHora(bloque.hora_fin)} del ${formatearFechaCorta(bloque.fecha)}.`,
      borrado: bloque,
    });
  };

  const deshacer = () => {
    if (!aviso?.borrado) return;
    // TODO backend: volver a crearlo con POST /api/disponibilidad
    const recuperado = aviso.borrado;
    setBloques((actuales) => [...actuales, recuperado]);
    setAviso({ texto: "Se recuperó el bloque." });
  };

  return (
    <>
      <ResumenDisponibilidad {...resumen} />
      <CrearHorarios existentes={bloques} onCrear={crear} />

      {aviso && (
        <div role="status" className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-seleccion px-4 py-3 text-sm font-semibold text-primario">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0" /> {aviso.texto}
          </span>
          {aviso.borrado && (
            <button type="button" onClick={deshacer} className="rounded-full px-3 py-1 text-marino underline-offset-2 hover:underline">
              Deshacer
            </button>
          )}
        </div>
      )}

      <h2 className="mb-4 text-lg font-bold text-marino">Mis horarios</h2>
      <ListaBloques bloques={bloques} onBorrar={borrar} />
    </>
  );
}
