"use client";
// Pantalla "Mi disponibilidad": guarda la lista de bloques de la estilista.
import { useState } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { ErrorApi } from "@/shared/api/cliente";
import { formatearFechaCorta, formatearHora } from "@/shared/utils/formato";
import { borrarBloque, crearBloques } from "../api";
import { resumenBloques, type BloqueNuevo } from "../reglas";
import type { BloqueDisponibilidad } from "../types";
import { CrearHorarios } from "./CrearHorarios";
import { ListaBloques } from "./ListaBloques";
import { ResumenDisponibilidad } from "./ResumenDisponibilidad";

interface Props {
  bloquesIniciales: BloqueDisponibilidad[];
}

interface Aviso {
  texto: string;
  tipo: "ok" | "error";
  borrado?: BloqueDisponibilidad; // si existe, el aviso muestra "Deshacer"
}

const mensajeDe = (e: unknown) => (e instanceof ErrorApi ? e.message : "No se pudo completar la acción. Inténtalo de nuevo.");

export function DisponibilidadVista({ bloquesIniciales }: Props) {
  const [bloques, setBloques] = useState(bloquesIniciales);
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const [guardando, setGuardando] = useState(false); // evita dos peticiones al mismo tiempo
  const resumen = resumenBloques(bloques);

  const crear = async (nuevos: BloqueNuevo[]) => {
    if (guardando) return;
    setGuardando(true);
    try {
      const { bloques: creados } = await crearBloques(nuevos); // POST /api/disponibilidad
      setBloques((actuales) => [...actuales, ...creados]);
      setAviso({ tipo: "ok", texto: `Se crearon ${creados.length} ${creados.length === 1 ? "bloque" : "bloques"}.` });
    } catch (e) {
      setAviso({ tipo: "error", texto: mensajeDe(e) });
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (bloque: BloqueDisponibilidad) => {
    if (guardando) return;
    setGuardando(true);
    try {
      await borrarBloque(bloque.id_disponibilidad); // DELETE /api/disponibilidad/:id
      setBloques((actuales) => actuales.filter((b) => b.id_disponibilidad !== bloque.id_disponibilidad));
      setAviso({
        tipo: "ok",
        texto: `Se borró el bloque de ${formatearHora(bloque.hora_inicio)} – ${formatearHora(bloque.hora_fin)} del ${formatearFechaCorta(bloque.fecha)}.`,
        borrado: bloque,
      });
    } catch (e) {
      setAviso({ tipo: "error", texto: mensajeDe(e) });
    } finally {
      setGuardando(false);
    }
  };

  // Deshacer vuelve a crear el bloque borrado (el nuevo tiene otro id)
  const deshacer = async () => {
    const borrado = aviso?.borrado;
    if (!borrado || guardando) return;
    setGuardando(true);
    try {
      const { bloques: creados } = await crearBloques([
        { fecha: borrado.fecha, hora_inicio: borrado.hora_inicio, hora_fin: borrado.hora_fin },
      ]);
      setBloques((actuales) => [...actuales, ...creados]);
      setAviso({ tipo: "ok", texto: "Se recuperó el bloque." });
    } catch (e) {
      setAviso({ tipo: "error", texto: mensajeDe(e) });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <ResumenDisponibilidad {...resumen} />
      <CrearHorarios existentes={bloques} onCrear={crear} />

      {aviso && (
        <div
          role={aviso.tipo === "error" ? "alert" : "status"}
          className={`mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            aviso.tipo === "error" ? "bg-peligro-suave text-peligro-texto" : "bg-seleccion text-primario"
          }`}
        >
          <span className="flex items-center gap-2">
            {aviso.tipo === "error" ? <CircleAlert className="size-4 shrink-0" /> : <CheckCircle2 className="size-4 shrink-0" />}
            {aviso.texto}
          </span>
          {aviso.borrado && aviso.tipo === "ok" && (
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
