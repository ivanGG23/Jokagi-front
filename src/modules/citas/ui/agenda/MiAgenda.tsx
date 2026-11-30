"use client";
// Carga la agenda de la estilista con sesión y después muestra AgendaVista.
// Se pide desde el navegador porque el token de la sesión vive ahí.
import { useEffect, useState } from "react";
import Link from "next/link";
import type { BloqueDisponibilidad } from "@/modules/disponibilidad/types";
import { ErrorApi } from "@/shared/api/cliente";
import { listarAgenda, listarHorariosDe } from "../../api";
import type { CitaAgenda } from "../../types";
import { AgendaVista } from "./AgendaVista";

type Carga =
  | { estado: "cargando" }
  | { estado: "lista"; citas: CitaAgenda[]; bloques: BloqueDisponibilidad[] }
  | { estado: "sin-sesion" }
  | { estado: "error" };

/** id de la estilista guardado al iniciar sesión (el backend vuelve a revisar el token) */
function idDeLaSesion(): number | null {
  try {
    const usuario = JSON.parse(localStorage.getItem("usuario") ?? "null");
    return usuario?.rol === "estilista" && Number.isInteger(usuario.id_usuario) ? usuario.id_usuario : null;
  } catch {
    return null;
  }
}

export function MiAgenda() {
  const [carga, setCarga] = useState<Carga>({ estado: "cargando" });

  useEffect(() => {
    let vigente = true;
    const id = idDeLaSesion();
    const pedir = id === null
      ? Promise.reject(new ErrorApi("Inicia sesión", 401))
      : Promise.all([listarAgenda(), listarHorariosDe(id)]);
    pedir
      .then(([citas, bloques]) => {
        if (vigente) setCarga({ estado: "lista", citas, bloques });
      })
      .catch((e) => {
        if (vigente) setCarga({ estado: e instanceof ErrorApi && (e.status === 401 || e.status === 403) ? "sin-sesion" : "error" });
      });
    return () => {
      vigente = false;
    };
  }, []);

  if (carga.estado === "cargando") {
    return <p className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">Cargando tu agenda…</p>;
  }
  if (carga.estado === "sin-sesion") {
    return (
      <p role="alert" className="rounded-2xl bg-crema-clara p-8 text-center text-sm text-gris">
        Para ver tu agenda inicia sesión con tu cuenta de estilista.{" "}
        <Link href="/login" className="font-semibold text-primario underline">
          Iniciar sesión
        </Link>
      </p>
    );
  }
  if (carga.estado === "error") {
    return (
      <p role="alert" className="rounded-2xl bg-peligro-suave p-8 text-center text-sm font-semibold text-peligro-texto">
        No pudimos cargar tu agenda. Recarga la página en unos minutos.
      </p>
    );
  }
  return <AgendaVista bloques={carga.bloques} citasIniciales={carga.citas} />;
}
